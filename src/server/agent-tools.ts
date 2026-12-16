import { verifyRuleChain, type SourceTestResult } from './catalog.ts'
import { readSettings } from './settings.ts'
import {
  ImportError,
  commitPrepared,
  isMediaKind,
  listSources,
  readStoredRule,
  stageImport,
  type ImportOutcome,
  type MediaKind,
  type SourceSummary
} from './sources.ts'

export type MediaImportPublic = Omit<ImportOutcome, 'ready'>

export interface MediaImportToolResult {
  import: MediaImportPublic
  tested: boolean
  tests: SourceTestResult[]
  summary: string
}

export interface MediaListSourcesToolResult {
  sources: SourceSummary[]
  total: number
  summary: string
}

export interface MediaGetSourceToolResult {
  ok: boolean
  summary?: SourceSummary
  rule?: Record<string, unknown>
  message: string
}

type ToolsHost = {
  tools: {
    register: (tool: unknown, options?: unknown) => () => void
  }
}

const textOutput = {
  schema: { type: 'string' },
  render: (_args: unknown, value: string) => [{ type: 'text', text: value }]
}

/**
 * Register list, get, and import tools.
 *
 * Builds registry-ready ToolDefinitions in-process. Do not `import('@deepseek-ai/dsh-tools')`
 * here: linked Profile installs resolve modules from this package's physical directory, where
 * host peer packages are not visible, so that import fails and registration is silently skipped.
 */
export function registerMediaAgentTools(ctx: ToolsHost, root: string): () => void {
  const disposeList = ctx.tools.register({
    name: 'taichi_media_list_sources',
    description:
      '列出多阅里已有的书籍、漫画、影视、音频源摘要（不含完整规则）。修已有源时先用它按名称或 host 找到 id，再调用 taichi_media_get_source。',
    parameters: {
      type: 'object',
      properties: {
        kind: {
          type: 'string',
          enum: ['manga', 'novel', 'video', 'audio'],
          description: '只看这一类：manga 漫画，novel 书籍，video 影视，audio 音频。省略则四类都返回。'
        },
        query: {
          type: 'string',
          description: '按源名称或 host 过滤，大小写不敏感。省略则返回全部摘要。'
        }
      },
      additionalProperties: false
    },
    output: textOutput,
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    presentCall: (args: Record<string, unknown>) => ({
      card: 'generic',
      kind: 'execute',
      title: '列出多阅源',
      rawInput: args
    }),
    async execute(args: { kind?: string, query?: string }) {
      const result = await runMediaListSourcesTool(root, args)
      return JSON.stringify(result, null, 2)
    }
  })
  const disposeGet = ctx.tools.register({
    name: 'taichi_media_get_source',
    description:
      '按 id 读取多阅里已存源的完整亦搜规则。用于检查或修改；改完后保留 rule.id，再用 taichi_media_import_sources 写回同一条。不知道 id 时先调用 taichi_media_list_sources。',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: '源编号。来自 taichi_media_list_sources 的 sources[].id，或上次导入的 import.saved[].id。'
        }
      },
      required: ['id'],
      additionalProperties: false
    },
    output: textOutput,
    timeoutMs: 30_000,
    isConcurrencySafe: () => true,
    presentCall: (args: Record<string, unknown>) => ({
      card: 'generic',
      kind: 'execute',
      title: '读取多阅源',
      rawInput: args
    }),
    async execute(args: { id?: string }) {
      const result = await runMediaGetSourceTool(root, args)
      return JSON.stringify(result, null, 2)
    }
  })
  const disposeImport = ctx.tools.register({
    name: 'taichi_media_import_sources',
    description:
      '把书籍、漫画、影视或音频的亦搜规则写入多阅。写入前会整链测试，五步全部成功才创建或覆盖，否则拒绝：能搜索到作品、有分类、分类中有内容、详情有章节（影视是剧集，书籍是章，漫画是话，音频是曲目）、章节能取出正文、图片地址、播放地址或音频地址。text 是规则 JSON、数组、eso:// 或规则文件地址；网站首页要先写成规则再传入。keyword 要用这个站上能搜到的词。修复已有源时，text 里必须保留 taichi_media_get_source 返回的原 id；测试失败不会覆盖原规则。',
    parameters: {
      type: 'object',
      properties: {
        text: {
          type: 'string',
          description: '亦搜规则：JSON、JSON 数组、eso://，或规则文件的下载地址。网站首页要先写成规则 JSON。更新已有源时 JSON 里保留原 id。'
        },
        kind: {
          type: 'string',
          enum: ['manga', 'novel', 'video', 'audio'],
          description: '四类之一：manga 漫画，novel 书籍，video 影视，audio 音频。规则没有 contentType 时必填。'
        },
        confirmed: {
          type: 'boolean',
          description: '规则含 @js: 或 loadJs 时，用户同意后才传 true。'
        },
        keyword: {
          type: 'string',
          description: '测源关键词；省略则用多阅设置里的测试词。'
        }
      },
      required: ['text'],
      additionalProperties: false
    },
    output: textOutput,
    timeoutMs: 120_000,
    isConcurrencySafe: () => false,
    presentCall: (args: Record<string, unknown>) => ({
      card: 'generic',
      kind: 'execute',
      title: '导入多阅源',
      rawInput: args
    }),
    async execute(args: {
      text: string
      kind?: string
      confirmed?: boolean
      keyword?: string
    }) {
      const result = await runMediaImportTool(root, args)
      return JSON.stringify(result, null, 2)
    }
  })
  return () => {
    disposeList()
    disposeGet()
    disposeImport()
  }
}

/** List stored source summaries, optionally filtered by kind and name/host. */
export async function runMediaListSourcesTool(root: string, args: {
  kind?: string
  query?: string
}): Promise<MediaListSourcesToolResult> {
  const kind = normalizeKind(args.kind)
  const query = typeof args.query === 'string' ? args.query.trim().toLowerCase() : ''
  const sources = (await listSources(root)).filter(source => {
    if (kind && source.kind !== kind) return false
    if (!query) return true
    return source.name.toLowerCase().includes(query) || source.host.toLowerCase().includes(query)
  })
  return {
    sources,
    total: sources.length,
    summary: summarizeList(sources.length, kind, query)
  }
}

/** Read one stored rule. Missing or illegal ids become a model-visible message, not a throw. */
export async function runMediaGetSourceTool(root: string, args: {
  id?: string
}): Promise<MediaGetSourceToolResult> {
  const id = typeof args.id === 'string' ? args.id.trim() : ''
  if (!id) {
    return {
      ok: false,
      message: '缺少 id。请先调用 taichi_media_list_sources 定位源。'
    }
  }
  try {
    const stored = await readStoredRule(root, id)
    return {
      ok: true,
      summary: stored.summary,
      rule: stored.rule,
      message: `已读取源 ${stored.summary.id}。修改后保留 rule.id，再用 taichi_media_import_sources 写回。`
    }
  } catch (error) {
    const message = error instanceof ImportError && error.message
      ? error.message
      : error instanceof Error && error.message
        ? error.message
        : '无法读取这条规则。'
    return {
      ok: false,
      message: `${message} 请先调用 taichi_media_list_sources 确认 id。`
    }
  }
}

/** Plan, require the full interface chain, and write only the rules that pass. */
export async function runMediaImportTool(root: string, args: {
  text: string
  kind?: string
  confirmed?: boolean
  keyword?: string
}): Promise<MediaImportToolResult> {
  const kind = normalizeKind(args.kind)
  const staged = await stageImport(root, args.text, {
    kind,
    confirmed: args.confirmed === true
  })
  if (staged.needsKind || staged.needsConfirm || staged.ready.length === 0) {
    return buildMediaImportToolResult(staged, null)
  }

  const settings = await readSettings(root)
  const keyword = typeof args.keyword === 'string' && args.keyword.trim()
    ? args.keyword.trim().slice(0, 40)
    : settings.testKeyword
  const tests: SourceTestResult[] = []
  const accepted: typeof staged.ready = []
  const chainRejected: ImportOutcome['rejected'] = []
  for (const prepared of staged.ready) {
    const result = await verifyRuleChain({
      id: prepared.id,
      name: prepared.rule.name || '未命名源',
      kind: prepared.kind,
      host: prepared.rule.host || '',
      browserRequired: prepared.browserRequired,
      rule: prepared.rule as unknown as Record<string, unknown>,
      keyword
    })
    tests.push(result)
    if (result.status === 'ok') {
      accepted.push(prepared)
      continue
    }
    chainRejected.push({
      name: result.name,
      reason: result.message || '整链测试未通过。',
      code: 'CHAIN_FAILED'
    })
  }

  const failedKeys = new Set(chainRejected.map(item => item.name))
  const preview = staged.preview.map(item => (
    failedKeys.has(item.name) ? { ...item, willAdd: false } : item
  ))
  const committed = accepted.length > 0
    ? await commitPrepared(root, accepted)
    : {
      needsConfirm: false as const,
      needsKind: false as const,
      rejected: [],
      preview,
      ready: [],
      saved: [],
      updated: 0,
      sources: staged.sources
    }
  return buildMediaImportToolResult({
    ...committed,
    needsConfirm: false,
    needsKind: false,
    rejected: [...staged.rejected, ...chainRejected],
    preview
  }, tests)
}

/** Pure helper for tests: strip ready and build the agent-facing payload. */
export function buildMediaImportToolResult(
  outcome: ImportOutcome,
  tests: SourceTestResult[] | null,
  testError?: string
): MediaImportToolResult {
  const { ready: _ready, ...publicImport } = outcome
  if (outcome.needsKind || outcome.needsConfirm) {
    return {
      import: publicImport,
      tested: false,
      tests: [],
      summary: summarizeGate(publicImport)
    }
  }
  if (tests) {
    return {
      import: publicImport,
      tested: true,
      tests,
      summary: summarizeChain(publicImport, tests)
    }
  }
  if (outcome.saved.length === 0) {
    return {
      import: publicImport,
      tested: false,
      tests: [],
      summary: summarizeGate(publicImport)
    }
  }
  return {
    import: publicImport,
    tested: false,
    tests: [],
    summary: `已导入 ${outcome.saved.length} 个源，但自动测源失败：${testError || '未知错误'}。请根据 import.saved 检查规则后重试导入。`
  }
}

function summarizeList(total: number, kind: MediaKind | null, query: string) {
  const filters = [
    kind ? `kind=${kind}` : '',
    query ? `query=${query}` : ''
  ].filter(Boolean)
  const head = filters.length > 0
    ? `共 ${total} 个源（${filters.join(' ')}）。`
    : `共 ${total} 个源。`
  if (total === 0) return `${head}没有匹配的源。`
  return `${head}用 id 调用 taichi_media_get_source 读取完整规则。`
}

function normalizeKind(value: unknown): MediaKind | null {
  if (value == null || value === '') return null
  if (!isMediaKind(value)) throw new Error('kind 必须是 manga、novel、video 或 audio。')
  return value
}

function summarizeGate(outcome: MediaImportPublic) {
  if (outcome.needsKind) {
    return '未落盘：缺少类型。请向用户确认 manga / novel / video / audio，然后带 kind 重试。'
  }
  if (outcome.needsConfirm) {
    return '未落盘：规则含脚本（@js: 或 loadJs）。向用户说明风险，明确同意后再带 confirmed: true 重试。'
  }
  if (outcome.rejected.length > 0 && outcome.saved.length === 0) {
    const reasons = outcome.rejected.map(item => `${item.name}: ${item.reason}`).join('；')
    return `未保存任何源。拒绝原因：${reasons}`
  }
  return '未保存任何源。请检查 text 是否为有效的亦搜规则 JSON（内容站主页 URL 不能直接作为 text）。'
}

function summarizeChain(outcome: MediaImportPublic, tests: SourceTestResult[]) {
  const failed = tests.filter(item => item.status !== 'ok')
  const lines: string[] = []
  if (outcome.saved.length === 0) {
    lines.push('未写入：整链测试未通过。失败的源没有创建，已有源不会被覆盖。')
  } else if (failed.length > 0) {
    lines.push(`已写入 ${outcome.saved.length} 个源（更新 ${outcome.updated}）。另有 ${failed.length} 条未通过，没有写入。`)
  } else {
    lines.push(`已写入 ${outcome.saved.length} 个源（更新 ${outcome.updated}）。整链测试通过。`)
  }
  for (const item of failed) {
    lines.push(`- ${item.name} [${item.stage || 'unknown'}] ${item.message || '无详情'}`)
  }
  if (failed.length > 0) {
    lines.push('请按失败步骤改正规则后再导入。')
  }
  return lines.join('\n')
}
