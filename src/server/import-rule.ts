import { randomUUID } from 'node:crypto'
import { createRule, decodeRule, isEsoStr, type Rule } from '@any-reader/rule-utils'

export type MediaKind = 'manga' | 'novel' | 'video' | 'audio'

export const MEDIA_KINDS: MediaKind[] = ['manga', 'novel', 'video', 'audio']

export interface ImportPreview {
  name: string
  kind: MediaKind | null
  host: string
  author: string
  hasScript: boolean
  browserRequired: boolean
  replacing: boolean
  willAdd: boolean
}

export interface ImportRejection {
  name: string
  reason: string
  code?: string
}

export interface PreparedRule {
  id: string
  kind: MediaKind
  hasScript: boolean
  browserRequired: boolean
  rule: Rule
}

export interface ImportPlan {
  needsConfirm: boolean
  needsKind: boolean
  rejected: ImportRejection[]
  preview: ImportPreview[]
  ready: PreparedRule[]
}

export class ImportError extends Error {
  status: number
  code: string

  constructor(message: string, status = 400, code = '') {
    super(message)
    this.name = 'ImportError'
    this.status = status
    this.code = code
  }
}

const KIND_CONTENT_TYPE: Record<MediaKind, number> = {
  manga: 0,
  novel: 1,
  video: 2,
  audio: 3
}

export function isMediaKind(value: unknown): value is MediaKind {
  return typeof value === 'string' && (MEDIA_KINDS as string[]).includes(value)
}

export function contentTypeForKind(kind: MediaKind): number {
  return KIND_CONTENT_TYPE[kind]
}

export function planImport(text: string, options: {
  kind?: MediaKind | null
  confirmed?: boolean
  existingIds?: ReadonlySet<string>
  existingSources?: ReadonlyArray<{ id: string, host: string, kind: MediaKind }>
}): ImportPlan {
  const { rules, rejected: parseRejected } = parseRuleText(text)
  if (rules.length === 0 && parseRejected.length === 0) {
    throw new ImportError('没有识别到规则。请粘贴亦搜 JSON、JSON 数组或 eso:// 规则。', 400, 'NO_RULE')
  }

  const rejected: ImportRejection[] = [...parseRejected]
  const preview: ImportPreview[] = []
  const ready: PreparedRule[] = []
  let needsKind = false
  let needsConfirm = false
  const chosen = options.kind ?? null
  const confirmed = options.confirmed === true
  const existingIds = options.existingIds
  const existingByHostKind = hostKindIndex(options.existingSources)
  const batchByHostKind = new Map<string, string>()

  if (rules.length === 0) {
    return { needsConfirm: false, needsKind: false, rejected, preview, ready }
  }

  for (const raw of rules) {
    const name = stringField(raw.name) || '未命名源'
    const host = stringField(raw.host)
    const author = stringField(raw.author)
    const flags = ruleFlags(raw)
    const contentType = readContentType(raw.contentType)
    const mapped = contentType === null ? null : kindForContentType(contentType)

    if (mapped === 'unsupported') {
      rejected.push({
        name,
        reason: `内容类型 ${contentType} 第一版不支持。`,
        code: 'UNSUPPORTED_TYPE'
      })
      continue
    }

    const rawId = stringField(raw.id)
    const safeId = isSafeRuleId(rawId)
    const kind = mapped ?? chosen
    const resolvedId = kind === null
      ? (safeId && existingIds?.has(rawId) ? rawId : null)
      : resolveSourceId({
        rawId,
        safeId,
        host,
        kind,
        existingIds,
        existingByHostKind,
        batchByHostKind
      })
    const replacing = Boolean(resolvedId && existingIds?.has(resolvedId))
    const item: ImportPreview = {
      name,
      kind,
      host,
      author,
      hasScript: flags.hasScript,
      browserRequired: flags.browserRequired,
      replacing,
      willAdd: !replacing
    }

    if (kind === null) {
      needsKind = true
      preview.push(item)
      continue
    }
    if (flags.hasScript && !confirmed) {
      needsConfirm = true
      preview.push(item)
      continue
    }

    const id = resolvedId
    const key = hostKindKey(host, kind)
    if (key && !batchByHostKind.has(key)) batchByHostKind.set(key, id)
    const storedType = mapped === null ? KIND_CONTENT_TYPE[kind] : contentType
    try {
      const rule = createRule({ ...raw, id, contentType: storedType ?? KIND_CONTENT_TYPE[kind] })
      preview.push(item)
      ready.push({
        id,
        kind,
        hasScript: flags.hasScript,
        browserRequired: flags.browserRequired,
        rule
      })
    } catch (error) {
      rejected.push({
        name,
        reason: error instanceof Error && error.message ? error.message : '无法保存这条规则。',
        code: 'RULE_BUILD'
      })
    }
  }

  return { needsConfirm, needsKind, rejected, preview, ready }
}

/** Same site + media kind maps to one library source; avoids duplicate creates from AI re-imports. */
export function hostKindKey(host: string, kind: MediaKind): string {
  const normalized = normalizeHost(host)
  return normalized ? `${kind}:${normalized}` : ''
}

function hostKindIndex(sources: ReadonlyArray<{ id: string, host: string, kind: MediaKind }> | undefined) {
  const index = new Map<string, string>()
  for (const source of sources ?? []) {
    const key = hostKindKey(source.host, source.kind)
    if (key && !index.has(key)) index.set(key, source.id)
  }
  return index
}

function resolveSourceId(input: {
  rawId: string
  safeId: boolean
  host: string
  kind: MediaKind
  existingIds?: ReadonlySet<string>
  existingByHostKind: Map<string, string>
  batchByHostKind: Map<string, string>
}): string {
  const key = hostKindKey(input.host, input.kind)
  if (input.safeId && input.existingIds?.has(input.rawId)) return input.rawId
  if (key) {
    const fromBatch = input.batchByHostKind.get(key)
    if (fromBatch) return fromBatch
    const fromExisting = input.existingByHostKind.get(key)
    if (fromExisting) return fromExisting
  }
  if (input.safeId) return input.rawId
  return randomUUID()
}

function normalizeHost(host: string) {
  const trimmed = host.trim()
  if (!trimmed) return ''
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`)
    return `${url.protocol}//${url.host}`.toLowerCase()
  } catch {
    return trimmed.toLowerCase().replace(/\/+$/, '')
  }
}

function parseRuleText(text: string): { rules: Array<Record<string, unknown>>, rejected: ImportRejection[] } {
  const trimmed = stripBom(text).trim()
  if (!trimmed) throw new ImportError('请先粘贴规则。', 400, 'EMPTY_PASTE')
  if (isEsoStr(trimmed)) return { rules: [decodeOne(trimmed)], rejected: [] }
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
    const lines = trimmed.split(/\s+/).filter(part => isEsoStr(part))
    if (lines.length > 0) return { rules: lines.map(decodeOne), rejected: [] }
    throw new ImportError('导入格式不支持。请粘贴亦搜 JSON、JSON 数组或 eso:// 规则。', 400, 'BAD_FORMAT')
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(trimmed)
  } catch {
    throw new ImportError('JSON 无法解析。请粘贴亦搜 JSON、JSON 数组或 eso:// 规则。', 400, 'BAD_JSON')
  }
  const items = Array.isArray(parsed) ? parsed : [parsed]
  const rules: Array<Record<string, unknown>> = []
  const rejected: ImportRejection[] = []
  const soft = Array.isArray(parsed)
  for (const [index, item] of items.entries()) {
    try {
      if (typeof item === 'string' && isEsoStr(item)) {
        rules.push(decodeOne(item))
        continue
      }
      if (isRuleRecord(item)) {
        rules.push(item)
        continue
      }
      throw new ImportError(`第 ${index + 1} 条不是亦搜规则。`, 400, 'NOT_RULE')
    } catch (error) {
      const reason = error instanceof ImportError ? error.message : `第 ${index + 1} 条不是亦搜规则。`
      const code = error instanceof ImportError && error.code ? error.code : 'NOT_RULE'
      if (!soft) throw error instanceof ImportError ? error : new ImportError(reason, 400, code)
      rejected.push({ name: `第 ${index + 1} 条`, reason, code })
    }
  }
  return { rules, rejected }
}

function decodeOne(text: string): Record<string, unknown> {
  try {
    const decoded = decodeRule(text) as unknown
    if (isRuleRecord(decoded)) return decoded
  } catch {
    // decodeRule throws on truncated or non-gzip payloads.
  }
  throw new ImportError('eso:// 规则无法解码。', 400, 'ESO_DECODE')
}

function stripBom(text: string) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
}

function isSafeRuleId(id: string) {
  return /^[\w.-]{1,200}$/.test(id)
}

function isRuleRecord(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const record = value as Record<string, unknown>
  return ['host', 'name', 'searchUrl', 'discoverUrl', 'contentItems', 'contentType', 'id'].some(key => key in record)
}

function readContentType(value: unknown): number | null {
  if (typeof value === 'number' && Number.isInteger(value)) return value
  if (typeof value === 'string' && value.trim() !== '' && Number.isInteger(Number(value))) return Number(value)
  return null
}

function kindForContentType(contentType: number): MediaKind | 'unsupported' {
  if (contentType === 0) return 'manga'
  if (contentType === 1 || contentType === 5) return 'novel'
  if (contentType === 2) return 'video'
  if (contentType === 3) return 'audio'
  return 'unsupported'
}

function ruleFlags(rule: Record<string, unknown>) {
  let hasScript = stringField(rule.loadJs).trim().length > 0
  let browserRequired = false
  visitStrings(rule, value => {
    if (value.includes('@js:')) hasScript = true
    if (value.includes('@web:')) browserRequired = true
  })
  return { hasScript, browserRequired }
}

function visitStrings(value: unknown, visit: (text: string) => void) {
  if (typeof value === 'string') {
    visit(value)
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) visitStrings(item, visit)
    return
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) visitStrings(item, visit)
  }
}

function stringField(value: unknown) {
  return typeof value === 'string' ? value : ''
}

