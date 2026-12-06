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
}

export interface ImportRejection {
  name: string
  reason: string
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

  constructor(message: string, status = 400) {
    super(message)
    this.name = 'ImportError'
    this.status = status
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

export function planImport(text: string, options: { kind?: MediaKind | null, confirmed?: boolean }): ImportPlan {
  const rules = parseRuleText(text)
  if (rules.length === 0) throw new ImportError('没有识别到规则。请粘贴亦搜 JSON、JSON 数组或 eso:// 规则。')

  const rejected: ImportRejection[] = []
  const preview: ImportPreview[] = []
  const ready: PreparedRule[] = []
  let needsKind = false
  let needsConfirm = false
  const chosen = options.kind ?? null
  const confirmed = options.confirmed === true

  for (const raw of rules) {
    const name = stringField(raw.name) || '未命名源'
    const host = stringField(raw.host)
    const author = stringField(raw.author)
    const flags = ruleFlags(raw)
    const contentType = readContentType(raw.contentType)
    const mapped = contentType === null ? null : kindForContentType(contentType)

    if (mapped === 'unsupported') {
      rejected.push({ name, reason: `内容类型 ${contentType} 第一版不支持。` })
      continue
    }

    const kind = mapped ?? chosen
    preview.push({
      name,
      kind,
      host,
      author,
      hasScript: flags.hasScript,
      browserRequired: flags.browserRequired
    })

    if (kind === null) {
      needsKind = true
      continue
    }
    if (flags.hasScript && !confirmed) {
      needsConfirm = true
      continue
    }

    const id = safeRuleId(stringField(raw.id))
    const storedType = mapped === null ? KIND_CONTENT_TYPE[kind] : contentType
    ready.push({
      id,
      kind,
      hasScript: flags.hasScript,
      browserRequired: flags.browserRequired,
      rule: createRule({ ...raw, id, contentType: storedType ?? KIND_CONTENT_TYPE[kind] })
    })
  }

  if (needsKind || needsConfirm) ready.length = 0

  return { needsConfirm, needsKind, rejected, preview, ready }
}

function parseRuleText(text: string): Array<Record<string, unknown>> {
  const trimmed = text.trim()
  if (!trimmed) throw new ImportError('请先粘贴规则。')
  if (/^https?:\/\//i.test(trimmed)) {
    throw new ImportError('请粘贴规则 JSON 或 eso:// 文本，不要只粘贴链接。')
  }
  if (isEsoStr(trimmed)) return [decodeOne(trimmed)]
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
    const lines = trimmed.split(/\s+/).filter(part => isEsoStr(part))
    if (lines.length > 0) return lines.map(decodeOne)
    throw new ImportError('导入格式不支持。请粘贴亦搜 JSON、JSON 数组或 eso:// 规则。')
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(trimmed)
  } catch {
    throw new ImportError('JSON 无法解析。请粘贴亦搜 JSON、JSON 数组或 eso:// 规则。')
  }
  const items = Array.isArray(parsed) ? parsed : [parsed]
  return items.map((item, index) => {
    if (typeof item === 'string' && isEsoStr(item)) return decodeOne(item)
    if (isRuleRecord(item)) return item
    throw new ImportError(`第 ${index + 1} 条不是亦搜规则。`)
  })
}

function decodeOne(text: string): Record<string, unknown> {
  try {
    const decoded = decodeRule(text) as unknown
    if (isRuleRecord(decoded)) return decoded
  } catch {
    // decodeRule throws on truncated or non-gzip payloads.
  }
  throw new ImportError('eso:// 规则无法解码。')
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

function safeRuleId(id: string) {
  if (/^[\w.-]{1,200}$/.test(id)) return id
  return randomUUID()
}
