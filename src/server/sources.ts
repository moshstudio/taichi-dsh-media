import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import {
  planImport,
  type ImportPlan,
  type MediaKind,
  type PreparedRule
} from './import-rule.ts'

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

export async function importSources(root: string, text: string, options: { kind?: MediaKind | null, confirmed?: boolean }): Promise<ImportOutcome> {
  const plan = planImport(text, options)
  if (plan.needsConfirm || plan.needsKind || plan.ready.length === 0) {
    return { ...plan, saved: [], sources: await listSources(root) }
  }

  const existing = await listSources(root)
  const enabledById = new Map(existing.map(source => [source.id, source.enabled]))
  const saved: SourceSummary[] = []
  for (const prepared of dedupeReady(plan.ready)) {
    const summary = summaryFrom(prepared, enabledById.get(prepared.id) ?? true)
    await writeRule(root, prepared.id, prepared.rule)
    saved.push(summary)
  }

  const savedIds = new Set(saved.map(source => source.id))
  const sources = [
    ...existing.filter(source => !savedIds.has(source.id)),
    ...saved
  ]
  await saveSources(root, sources)
  return { ...plan, ready: dedupeReady(plan.ready), saved, sources }
}

export async function setSourceEnabled(root: string, id: string, enabled: boolean): Promise<SourceSummary[]> {
  const sources = await listSources(root)
  const target = sources.find(source => source.id === id)
  if (!target) {
    const error = new Error('找不到这个源。')
    ;(error as Error & { status?: number }).status = 404
    throw error
  }
  target.enabled = enabled
  await saveSources(root, sources)
  return sources
}

async function ensureDataRoot(root: string) {
  await mkdir(join(root, 'rules'), { recursive: true })
}

async function saveSources(root: string, sources: SourceSummary[]) {
  await ensureDataRoot(root)
  await writeFile(join(root, SOURCES_FILE), `${JSON.stringify(sources, null, 2)}\n`, 'utf8')
}

async function writeRule(root: string, id: string, rule: PreparedRule['rule']) {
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
