import { Readable } from 'node:stream'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { join } from 'node:path'
import Schema from '@deepseek-ai/schemastery'
import { registerMediaAgentSkill } from '../src/server/agent-skill.ts'
import { registerMediaAgentTools } from '../src/server/agent-tools.ts'
import { loadChapters, loadContent, loadDiscover, loadDiscoverMap, searchCatalog, testSources } from '../src/server/catalog.ts'
import { prepareRuleRuntime } from '../src/server/rule-runtime.ts'
import { createRuleManager } from '@any-reader/core'
import { ImportError, batchSources, deleteSource, exportRules, importSources, isMediaKind, listSources, readStoredRule, reorderSources, setSourceEnabled, setSourceKind } from '../src/server/sources.ts'
import { readLibrary, updateLibrary } from '../src/server/library.ts'
import { proxyMedia, rewritePlaylist } from '../src/server/media.ts'
import { readSettings, writeSettings } from '../src/server/settings.ts'

export const name = 'taichi-dsh-media'
// Match oil-creator: do not hard-inject host seams; soft-inject each capability.
// root is optional so the shipped patch can stay a plain insert for market hot-mount.
export const Config = Schema.object({
  root: Schema.string()
})

const MAX_BODY = 8_000_000
const PLUGIN_DATA_DIR = 'taichi-dsh-media'

type MediaConfig = { root?: string }

function resolvePluginRoot(config: MediaConfig | undefined): string {
  if (typeof config?.root === 'string' && config.root !== '') return config.root
  const home = process.env.DSH_HOME
  if (typeof home === 'string' && home !== '') return join(home, PLUGIN_DATA_DIR)
  throw new TypeError('taichi-dsh-media: config.root or DSH_HOME is required')
}

type Dispose = () => void

type HostLogger = { warn?: (...args: unknown[]) => void; info?: (...args: unknown[]) => void }

type HostContext = {
  inject: (deps: string[], callback: (scoped: HostContext) => void | Dispose) => void
  effect: (callback: () => void | Dispose, label?: string) => void
  logger?: HostLogger
}

type WebRoute = {
  kind: 'exact'
  path: string
  handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>
}

type WebContext = HostContext & {
  webServer: { register: (route: WebRoute) => void | Dispose }
}

type HttpRoute = {
  path: string
  methods: string[]
  requestBody?: string
  fetch: (request: BodyRequest) => Promise<Response | undefined>
}

// register() 的返回值才是停用时要调用的注销。没有返回函数时不能当成已经接上生命周期。
function explicitDisposer(dispose: void | Dispose, label: string, logger?: HostLogger): Dispose {
  if (typeof dispose === 'function') return dispose
  logger?.warn?.('taichi-dsh-media: %s did not return a disposer', label)
  return () => {
    logger?.warn?.('taichi-dsh-media: %s stayed registered after disable', label)
  }
}

function bindRoute(ctx: WebContext, isDisposed: () => boolean, route: HttpRoute) {
  ctx.effect(() => {
    const dispose = ctx.webServer.register({
      kind: 'exact',
      path: route.path,
      handler: async (req, res) => {
        if (isDisposed()) return
        const method = req.method || 'GET'
        if (!route.methods.includes(method)) {
          if (isDisposed() || res.headersSent) return
          res.writeHead(405, { allow: route.methods.join(', '), 'cache-control': 'no-store' })
          res.end()
          return
        }
        const response = await route.fetch(incomingRequest(req))
        if (isDisposed() || response == null || res.headersSent || res.writableEnded) return
        await writeFetchResponse(res, response)
      }
    })
    return explicitDisposer(dispose, `route ${route.path}`, ctx.logger)
  }, `taichi-dsh-media: ${route.path}`)
}

function incomingRequest(req: IncomingMessage): BodyRequest {
  return {
    method: req.method,
    url: req.url,
    headers: {
      get(name: string) {
        const value = req.headers[name.toLowerCase()]
        if (Array.isArray(value)) return value.join(', ')
        return value ?? null
      }
    },
    async text() {
      const chunks: Buffer[] = []
      for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
      return Buffer.concat(chunks).toString('utf8')
    }
  }
}

async function writeFetchResponse(res: ServerResponse, response: Response) {
  const headers: Record<string, string> = {}
  response.headers.forEach((value, key) => { headers[key] = value })
  res.writeHead(response.status, headers)
  if (!response.body) {
    res.end()
    return
  }
  const body = Readable.fromWeb(response.body as import('node:stream/web').ReadableStream)
  await new Promise<void>((resolve, reject) => {
    body.on('error', reject)
    res.on('error', reject)
    res.on('finish', () => resolve())
    body.pipe(res)
  })
}

export function apply(ctx: HostContext, config?: MediaConfig) {
  const root = resolvePluginRoot(config)
  // Same soft-inject pattern as oil-oil/dsh-oil-creator host entry.
  // Effects live on the injected context, so disable (and a missing service) drops only that capability.
  ctx.inject(['skills'], scoped => {
    scoped.effect(() => {
      try {
        const dispose = registerMediaAgentSkill(scoped as Parameters<typeof registerMediaAgentSkill>[0])
        scoped.logger?.info?.('taichi-dsh-media: registered skill taichi-media')
        return explicitDisposer(dispose, 'skill taichi-media', scoped.logger)
      } catch (error) {
        scoped.logger?.warn?.(
          'taichi-dsh-media: skill registration failed: %s',
          error instanceof Error ? error.message : String(error)
        )
      }
    }, 'taichi-dsh-media: skill')
  })
  ctx.inject(['tools'], scoped => {
    scoped.effect(() => {
      try {
        const dispose = registerMediaAgentTools(scoped as Parameters<typeof registerMediaAgentTools>[0], root)
        scoped.logger?.info?.('taichi-dsh-media: registered tools taichi_media_list_sources, taichi_media_get_source, taichi_media_import_sources')
        return explicitDisposer(dispose, 'tools taichi_media_list_sources, taichi_media_get_source, taichi_media_import_sources', scoped.logger)
      } catch (error) {
        scoped.logger?.warn?.(
          'taichi-dsh-media: tool registration failed: %s',
          error instanceof Error ? error.message : String(error)
        )
      }
    }, 'taichi-dsh-media: tools')
  })
  ctx.inject(['webServer'], scoped => {
    registerMediaRoutes(scoped as WebContext, root)
  })
}

function registerMediaRoutes(ctx: WebContext, root: string) {
  // Set on dispose before route effects run: this effect is registered last, and Cordis disposes effects in reverse order.
  let disposed = false
  const finish = <T>(value: T): T | undefined => disposed ? undefined : value

  function json(body: unknown, status = 200) {
    if (disposed) return
    return Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
  }

  function fail(error: unknown, fallback: string, code = '') {
    const status = typeof (error as { status?: number }).status === 'number'
      ? (error as { status: number }).status
      : 500
    const message = error instanceof ImportError
      ? error.message
      : status === 404 && error instanceof Error
        ? error.message
        : fallback
    if (status >= 500) ctx.logger?.warn?.('taichi-dsh-media: %s', error instanceof Error ? error.message : String(error))
    const resolved = error instanceof ImportError && error.code ? error.code : code
    return json(resolved ? { error: message, code: resolved } : { error: message }, status)
  }

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources',
    methods: ['GET'],
    requestBody: 'buffered',
    async fetch() {
      try {
        return json({ sources: await listSources(root) })
      } catch (error) {
        return fail(error, '无法读取源列表。', 'LIST_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/import',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.text !== 'string') throw new ImportError('请提交要导入的规则文本。', 400, 'MISSING_TEXT')
        const kind = body.kind == null || body.kind === '' ? null : body.kind
        if (kind !== null && !isMediaKind(kind)) throw new ImportError('请在漫画、小说、影视、音频里选择类型。', 400, 'BAD_KIND')
        const outcome = await importSources(root, body.text, {
          kind,
          confirmed: body.confirmed === true
        })
        const { ready: _ready, ...publicOutcome } = outcome
        return json(publicOutcome)
      } catch (error) {
        return fail(error, '无法导入规则。', 'IMPORT_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/delete',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.id !== 'string') throw new ImportError('请指定要删除的源。', 400, 'MISSING_ID')
        return json({ sources: await deleteSource(root, body.id) })
      } catch (error) {
        return fail(error, '无法删除规则。', 'DELETE_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/enabled',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.id !== 'string' || typeof body.enabled !== 'boolean') {
          throw new ImportError('请指定要启用或停用的源。', 400, 'BAD_ENABLED')
        }
        return json({ sources: await setSourceEnabled(root, body.id, body.enabled) })
      } catch (error) {
        return fail(error, '无法更新源的启用状态。', 'ENABLE_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/batch',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.action !== 'string') throw new ImportError('请选择启用、停用或删除。', 400, 'BAD_ACTION')
        return json({ sources: await batchSources(root, body.action, body.ids) })
      } catch (error) {
        return fail(error, '无法更新这些源。', 'BATCH_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/rule',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.id !== 'string') throw new ImportError('请指定源。', 400, 'MISSING_ID')
        return json(await readStoredRule(root, body.id))
      } catch (error) {
        return fail(error, '无法读取这条规则。', 'RULE_UNREADABLE')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/kind',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.id !== 'string') throw new ImportError('请指定源。', 400, 'MISSING_ID')
        if (!isMediaKind(body.kind)) throw new ImportError('请在漫画、小说、影视、音频里选择类型。', 400, 'BAD_KIND')
        return json({ sources: await setSourceKind(root, body.id, body.kind) })
      } catch (error) {
        return fail(error, '无法更新规则类型。', 'KIND_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/export',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json({ rules: await exportRules(root, body.ids) })
      } catch (error) {
        return fail(error, '无法导出规则。', 'EXPORT_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/order',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json({ sources: await reorderSources(root, body.ids) })
      } catch (error) {
        return fail(error, '无法调整源顺序。', 'ORDER_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/sources/test',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json(await testSources(root, body))
      } catch (error) {
        return fail(error, '无法测试这些源。', 'TEST_FAILED')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/search',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json(await searchCatalog(root, body))
      } catch (error) {
        return fail(error, '搜索失败。')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/discover-map',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json(await loadDiscoverMap(root, body.sourceId))
      } catch (error) {
        return fail(error, '无法读取发现分类。')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/discover',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json(await loadDiscover(root, body.sourceId, body.value, body.page))
      } catch (error) {
        return fail(error, '无法读取发现列表。')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/chapters',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json(await loadChapters(root, body.sourceId, body.url, body.page))
      } catch (error) {
        return fail(error, '无法读取目录。')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/content',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        return json(await loadContent(root, body.sourceId, body.url))
      } catch (error) {
        return fail(error, '无法读取内容。')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/library',
    methods: ['GET', 'POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        if (request.method === 'GET') return json(await readLibrary(root))
        const body = await readJson(request)
        const payload = body.action === 'clear-history'
          ? null
          : body.action === 'unfavorite' || body.action === 'remove-history'
            ? body
            : body.entry
        return json(await updateLibrary(root, body.action, payload))
      } catch (error) {
        return fail(error, request.method === 'GET' ? '无法读取书架。' : '无法更新书架。')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/media',
    methods: ['GET'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const current = requestUrl(request)
        const media = await proxyMedia(
          root,
          current.searchParams.get('sourceId') || '',
          current.searchParams.get('url') || '',
          request.headers.get('range')
        )
        return finish(media)
      } catch (error) {
        return fail(error, '无法读取媒体。')
      }
    }
  })

  bindRoute(ctx, () => disposed, {
    path: '/api/taichi-dsh-media/settings',
    methods: ['GET', 'POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        if (request.method === 'GET') {
          return json({ settings: await readSettings(root), dataDir: root })
        }
        const body = await readJson(request)
        return json({ settings: await writeSettings(root, body), dataDir: root })
      } catch (error) {
        return fail(error, request.method === 'GET' ? '无法读取设置。' : '无法保存设置。')
      }
    }
  })

  ctx.effect(() => () => { disposed = true }, 'taichi-dsh-media: requests')
}

interface BodyRequest {
  method?: string
  url?: string
  text: () => Promise<string>
  headers: { get: (name: string) => string | null }
}

function requestUrl(request: BodyRequest) {
  const raw = request.url || ''
  try {
    return new URL(raw)
  } catch {
    return new URL(raw || '/', 'http://localhost')
  }
}

async function readJson(request: BodyRequest): Promise<Record<string, unknown>> {
  const length = Number(request.headers.get('content-length'))
  if (Number.isFinite(length) && length > MAX_BODY) throw new ImportError('规则内容过大。', 413, 'RULE_TOO_LARGE')
  const text = await request.text()
  if (text.length > MAX_BODY) throw new ImportError('规则内容过大。', 413, 'RULE_TOO_LARGE')
  try {
    const parsed = JSON.parse(text) as unknown
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('invalid')
    return parsed as Record<string, unknown>
  } catch (error) {
    if (error instanceof ImportError) throw error
    throw new ImportError('请求格式不正确。', 400, 'BAD_REQUEST')
  }
}

export {
  importSources,
  listSources,
  setSourceEnabled,
  setSourceKind,
  batchSources,
  exportRules,
  reorderSources,
  readStoredRule,
  deleteSource,
  proxyMedia,
  rewritePlaylist,
  searchCatalog,
  testSources,
  loadDiscoverMap,
  loadDiscover,
  loadChapters,
  loadContent,
  prepareRuleRuntime,
  createRuleManager,
  readLibrary,
  updateLibrary,
  readSettings,
  writeSettings
}

export {
  TAICHI_MEDIA_SKILL,
  TAICHI_MEDIA_SKILL_CONTENT,
  TAICHI_MEDIA_SKILL_DESCRIPTION,
  TAICHI_MEDIA_SKILL_NAME,
  registerMediaAgentSkill
} from '../src/server/agent-skill.ts'

export {
  buildMediaImportToolResult,
  registerMediaAgentTools,
  runMediaGetSourceTool,
  runMediaImportTool,
  runMediaListSourcesTool
} from '../src/server/agent-tools.ts'

export {
  applySourceOrder,
  moveVisibleId,
  nudgeVisibleId,
  sameIdOrder
} from '../src/source-order.ts'
