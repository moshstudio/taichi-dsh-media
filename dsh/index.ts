import Schema from '@deepseek-ai/schemastery'
import { ImportError, importSources, isMediaKind, listSources, setSourceEnabled } from '../src/server/sources.ts'

export const name = 'taichi-dsh-media'
export const inject = ['connection']
export const Config = Schema.object({
  root: Schema.string().required()
})

const MAX_BODY = 8_000_000

type MediaConfig = { root: string }
type FetchContext = {
  connection: { fetch: { register: (route: unknown) => void } }
  logger?: { warn?: (...args: unknown[]) => void }
}

export function apply(ctx: FetchContext, config: MediaConfig) {
  ctx.connection.fetch.register({
    path: '/api/taichi-dsh-media/sources',
    methods: ['GET'],
    requestBody: 'buffered',
    async fetch() {
      try {
        const sources = await listSources(config.root)
        return json({ sources })
      } catch (error) {
        return fail(ctx, error, '无法读取源列表。')
      }
    }
  })

  ctx.connection.fetch.register({
    path: '/api/taichi-dsh-media/sources/import',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.text !== 'string') throw new ImportError('请提交要导入的规则文本。')
        const kind = body.kind == null || body.kind === '' ? null : body.kind
        if (kind !== null && !isMediaKind(kind)) throw new ImportError('请在漫画、小说、影视、音频里选择类型。')
        const outcome = await importSources(config.root, body.text, {
          kind,
          confirmed: body.confirmed === true
        })
        const { ready: _ready, ...publicOutcome } = outcome
        return json(publicOutcome)
      } catch (error) {
        return fail(ctx, error, '无法导入规则。')
      }
    }
  })

  ctx.connection.fetch.register({
    path: '/api/taichi-dsh-media/sources/enabled',
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request: BodyRequest) {
      try {
        const body = await readJson(request)
        if (typeof body.id !== 'string' || typeof body.enabled !== 'boolean') {
          throw new ImportError('请指定要启用或停用的源。')
        }
        const sources = await setSourceEnabled(config.root, body.id, body.enabled)
        return json({ sources })
      } catch (error) {
        return fail(ctx, error, '无法更新源的启用状态。')
      }
    }
  })
}

interface BodyRequest {
  text: () => Promise<string>
  headers: { get: (name: string) => string | null }
}

async function readJson(request: BodyRequest): Promise<Record<string, unknown>> {
  const length = Number(request.headers.get('content-length'))
  if (Number.isFinite(length) && length > MAX_BODY) throw new ImportError('规则内容过大。', 413)
  const text = await request.text()
  if (text.length > MAX_BODY) throw new ImportError('规则内容过大。', 413)
  try {
    const parsed = JSON.parse(text) as unknown
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('invalid')
    return parsed as Record<string, unknown>
  } catch {
    throw new ImportError('请求格式不正确。')
  }
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
}

function fail(ctx: FetchContext, error: unknown, fallback: string) {
  const status = typeof (error as { status?: number }).status === 'number'
    ? (error as { status: number }).status
    : 500
  const message = error instanceof ImportError
    ? error.message
    : status === 404 && error instanceof Error
      ? error.message
      : fallback
  if (status >= 500) ctx.logger?.warn?.('taichi-dsh-media: %s', error instanceof Error ? error.message : String(error))
  return json({ error: message }, status)
}

export { importSources, listSources, setSourceEnabled }
