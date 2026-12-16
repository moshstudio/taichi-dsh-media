import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import {
  ImportError,
  contentTypeForKind,
  planImport,
  type ImportPlan,
  type MediaKind,
  type PreparedRule
} from './import-rule.ts'
import { dropSourceEntries } from './library.ts'
import { applySourceOrder, sameIdOrder } from '../source-order.ts'

export type { MediaKind } from './import-rule.ts'
export { ImportError, isMediaKind } from './import-rule.ts'

export interface SourceSummary {
  id: string
  name: string
  kind: MediaKind
  enabled: boolean
  host: string
  author: string
  hasScript: boolean
  browserRequired: boolean
}

export interface ImportOutcome extends ImportPlan {
  saved: SourceSummary[]
  updated: number
  sources: SourceSummary[]
}

const SOURCES_FILE = 'sources.json'

export async function listSources(root: string): Promise<SourceSummary[]> {
  await ensureDataRoot(root)
  try {
    const raw = await readFile(join(root, SOURCES_FILE), 'utf8')
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isSummary)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw error
  }
}

const RULE_TEXT_LIMIT = 8_000_000

export async function resolveImportText(text: string): Promise<string> {
  const trimmed = text.trim()
  if (!/^https?:\/\/\S+$/i.test(trimmed)) return text
  let target: URL
  try {
    target = new URL(trimmed)
  } catch {
    throw new ImportError('链接无效。', 400, 'URL_INVALID')
  }
  if (target.protocol !== 'http:' && target.protocol !== 'https:') {
    throw new ImportError('只支持 http 或 https 链接。', 400, 'URL_PROTOCOL')
  }
  let response: Response
  try {
    response = await fetch(target, {
      redirect: 'follow',
      headers: { 'user-agent': 'taichi-dsh-media' },
      signal: AbortSignal.timeout(20_000)
    })
  } catch {
    throw new ImportError('无法下载规则。', 400, 'URL_DOWNLOAD')
  }
  if (!response.ok) throw new ImportError(`无法下载规则（${response.status}）。`, 400, 'URL_HTTP')
  const body = await readLimitedText(response)
  if (!body.trim()) throw new ImportError('链接里没有规则内容。', 400, 'URL_EMPTY')
  return body
}

/** Parse and match rules without writing. The agent tool verifies this plan before commit. */
export async function stageImport(root: string, text: string, options: { kind?: MediaKind | null, confirmed?: boolean }): Promise<ImportOutcome> {
  const { plan, ready, existing } = await planSources(root, text, options)
  return { ...plan, ready, saved: [], updated: 0, sources: existing }
}

/** Write rules that already passed the full interface chain. */
export async function commitPrepared(root: string, ready: PreparedRule[]): Promise<ImportOutcome> {
  const existing = await listSources(root)
  const unique = dedupeReady(ready)
  if (unique.length === 0) {
    return {
      needsConfirm: false,
      needsKind: false,
      rejected: [],
      preview: [],
      ready: unique,
      saved: [],
      updated: 0,
      sources: existing
    }
  }
  const written = await writeReady(root, existing, unique)
  return {
    needsConfirm: false,
    needsKind: false,
    rejected: [],
    preview: [],
    ready: unique,
    ...written
  }
}

export async function importSources(root: string, text: string, options: { kind?: MediaKind | null, confirmed?: boolean }): Promise<ImportOutcome> {
  const { plan, ready, existing } = await planSources(root, text, options)
  // Hold the whole batch until every item has a kind and scripts are confirmed.
  if (plan.needsConfirm || plan.needsKind || ready.length === 0) {
    return { ...plan, ready, saved: [], updated: 0, sources: existing }
  }
  const written = await writeReady(root, existing, ready)
  return { ...plan, ready, ...written }
}

async function planSources(root: string, text: string, options: { kind?: MediaKind | null, confirmed?: boolean }) {
  const existing = await listSources(root)
  const existingIds = new Set(existing.map(source => source.id))
  const plan = planImport(await resolveImportText(text), {
    ...options,
    existingIds,
    existingSources: existing.map(source => ({ id: source.id, host: source.host, kind: source.kind }))
  })
  return { plan, ready: dedupeReady(plan.ready), existing }
}

async function writeReady(root: string, existing: SourceSummary[], ready: PreparedRule[]) {
  const existingIds = new Set(existing.map(source => source.id))
  const enabledById = new Map(existing.map(source => [source.id, source.enabled]))
  const saved: SourceSummary[] = []
  const writtenNew: string[] = []
  try {
    for (const prepared of ready) {
      const previous = enabledById.get(prepared.id)
      const enabled = previous ?? !prepared.browserRequired
      const summary = summaryFrom(prepared, enabled)
      const isNew = !existingIds.has(prepared.id)
      await writeRule(root, prepared.id, prepared.rule)
      if (isNew) writtenNew.push(prepared.id)
      saved.push(summary)
    }

    const savedIds = new Set(saved.map(source => source.id))
    const sources = [
      ...existing.filter(source => !savedIds.has(source.id)),
      ...saved
    ]
    await saveSources(root, sources)
    const updated = saved.filter(source => existingIds.has(source.id)).length
    return { saved, updated, sources }
  } catch (error) {
    for (const id of writtenNew) {
      await unlink(join(root, 'rules', `${id}.json`)).catch(() => {})
    }
    throw error
  }
}

export async function readStoredRule(root: string, id: string): Promise<{ summary: SourceSummary, rule: Record<string, unknown> }> {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  const sources = await listSources(root)
  const summary = sources.find(source => source.id === id)
  if (!summary) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  try {
    const raw = await readFile(join(root, 'rules', `${id}.json`), 'utf8')
    const rule = JSON.parse(raw) as unknown
    if (!rule || typeof rule !== 'object' || Array.isArray(rule)) throw new Error('invalid')
    return { summary, rule: rule as Record<string, unknown> }
  } catch (error) {
    if (error instanceof ImportError) throw error
    throw new ImportError('无法读取这条规则。', 500, 'RULE_UNREADABLE')
  }
}

export async function deleteSource(root: string, id: string): Promise<SourceSummary[]> {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  const sources = await listSources(root)
  if (!sources.some(source => source.id === id)) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  const next = sources.filter(source => source.id !== id)
  await dropSourceEntries(root, id)
  await unlink(join(root, 'rules', `${id}.json`)).catch(error => {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  })
  await saveSources(root, next)
  return next
}

export async function setSourceEnabled(root: string, id: string, enabled: boolean): Promise<SourceSummary[]> {
  const sources = await listSources(root)
  const target = sources.find(source => source.id === id)
  if (!target) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  target.enabled = enabled
  await saveSources(root, sources)
  return sources
}

export async function batchSources(root: string, action: string, ids: unknown): Promise<SourceSummary[]> {
  if (action !== 'enable' && action !== 'disable' && action !== 'delete') {
    throw new ImportError('请选择启用、停用或删除。', 400, 'BAD_ACTION')
  }
  const unique = sourceIds(ids)
  if (action === 'delete') {
    let latest = await listSources(root)
    for (const id of unique) {
      if (!latest.some(source => source.id === id)) continue
      latest = await deleteSource(root, id)
    }
    return latest
  }
  const enabled = action === 'enable'
  const sources = await listSources(root)
  const wanted = new Set(unique)
  for (const source of sources) {
    if (wanted.has(source.id)) source.enabled = enabled
  }
  await saveSources(root, sources)
  return sources
}

export async function setSourceKind(root: string, id: string, kind: MediaKind): Promise<SourceSummary[]> {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  const sources = await listSources(root)
  const target = sources.find(source => source.id === id)
  if (!target) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  const stored = await readStoredRule(root, id)
  await writeRule(root, id, { ...stored.rule, contentType: contentTypeForKind(kind) })
  target.kind = kind
  await saveSources(root, sources)
  return sources
}

export async function exportRules(root: string, ids: unknown): Promise<Record<string, unknown>[]> {
  const unique = sourceIds(ids)
  const rules: Record<string, unknown>[] = []
  for (const id of unique) {
    try {
      rules.push((await readStoredRule(root, id)).rule)
    } catch (error) {
      if (error instanceof ImportError && error.status === 404) continue
      throw error
    }
  }
  if (rules.length === 0) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  return rules
}

/**
 * Persist a new relative order. `ids` may be the full list or a filtered
 * subset (type / status / search); other sources keep their slots.
 */
export async function reorderSources(root: string, ids: unknown): Promise<SourceSummary[]> {
  const ordered = sourceIds(ids)
  if (ordered.length === 0) throw new ImportError('请指定要调整顺序的源。', 400, 'BAD_ORDER')
  const sources = await listSources(root)
  const known = new Set(sources.map(source => source.id))
  for (const id of ordered) {
    if (!known.has(id)) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')
  }
  const next = applySourceOrder(sources, ordered)
  if (sameIdOrder(sources, next)) return sources
  await saveSources(root, next)
  return next
}

async function ensureDataRoot(root: string) {
  await mkdir(join(root, 'rules'), { recursive: true })
}

async function saveSources(root: string, sources: SourceSummary[]) {
  await ensureDataRoot(root)
  await writeFile(join(root, SOURCES_FILE), `${JSON.stringify(sources, null, 2)}\n`, 'utf8')
}

async function readLimitedText(response: Response): Promise<string> {
  const declared = Number(response.headers.get('content-length'))
  if (Number.isFinite(declared) && declared > RULE_TEXT_LIMIT) {
    throw new ImportError('规则内容过大。', 413, 'RULE_TOO_LARGE')
  }
  if (!response.body) {
    const body = await response.text()
    if (body.length > RULE_TEXT_LIMIT) throw new ImportError('规则内容过大。', 413, 'RULE_TOO_LARGE')
    return body
  }
  const reader = response.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      size += value.byteLength
      if (size > RULE_TEXT_LIMIT) throw new ImportError('规则内容过大。', 413, 'RULE_TOO_LARGE')
      chunks.push(value)
    }
  } catch (error) {
    await reader.cancel().catch(() => {})
    throw error
  } finally {
    reader.releaseLock()
  }
  const merged = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    merged.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder().decode(merged)
}

function sourceIds(ids: unknown): string[] {
  if (!Array.isArray(ids) || ids.some(id => typeof id !== 'string')) {
    throw new ImportError('请指定源。', 400, 'BAD_IDS')
  }
  return [...new Set(ids.filter(id => /^[\w.-]{1,200}$/.test(id)))]
}

async function writeRule(root: string, id: string, rule: PreparedRule['rule'] | Record<string, unknown>) {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new Error('规则编号不能作为文件名。')
  const directory = resolve(root, 'rules')
  const file = resolve(directory, `${id}.json`)
  if (relative(directory, file) !== `${id}.json`) throw new Error('规则编号不能作为文件名。')
  await mkdir(directory, { recursive: true })
  await writeFile(file, `${JSON.stringify(rule, null, 2)}\n`, 'utf8')
}

function summaryFrom(prepared: PreparedRule, enabled: boolean): SourceSummary {
  return {
    id: prepared.id,
    name: prepared.rule.name || '未命名源',
    kind: prepared.kind,
    enabled,
    host: prepared.rule.host || '',
    author: prepared.rule.author || '',
    hasScript: prepared.hasScript,
    browserRequired: prepared.browserRequired
  }
}

function dedupeReady(rules: PreparedRule[]) {
  const byId = new Map<string, PreparedRule>()
  for (const rule of rules) byId.set(rule.id, rule)
  return [...byId.values()]
}

function isSummary(value: unknown): value is SourceSummary {
  if (!value || typeof value !== 'object') return false
  const source = value as Partial<SourceSummary>
  return typeof source.id === 'string'
    && typeof source.name === 'string'
    && (source.kind === 'manga' || source.kind === 'novel' || source.kind === 'video' || source.kind === 'audio')
    && typeof source.enabled === 'boolean'
}
