import { createRuleManager, type RuleManager } from '@any-reader/core'
import type { Rule } from '@any-reader/rule-utils'
import { ImportError, isMediaKind, type MediaKind } from './import-rule.ts'
import { absoluteUrl, exposeImage } from './media.ts'
import { listSources, readStoredRule, type SourceSummary } from './sources.ts'
import { readSettings } from './settings.ts'

export interface SearchHit {
  sourceId: string
  sourceName: string
  kind: MediaKind
  url: string
  name: string
  author: string
  cover: string
  chapter: string
  description: string
  host: string
}

export interface SourceFault {
  sourceId: string
  sourceName: string
  message: string
}

export interface SearchOutcome {
  groups: Record<MediaKind, SearchHit[]>
  errors: SourceFault[]
  page: number
  hasMore: boolean
}

export interface DiscoverGroup {
  name: string
  pairs: Array<{ name: string, value: string }>
}

export interface ChapterRow {
  url: string
  name: string
  cover: string
  time: string
}

const TIMEOUT_MS = 20_000
const discoverSessions = new Map<string, { manager: RuleManager, at: number }>()

export async function searchCatalog(root: string, input: { keyword?: unknown, kind?: unknown, concurrency?: unknown, page?: unknown }): Promise<SearchOutcome> {
  const keyword = typeof input.keyword === 'string' ? input.keyword.trim() : ''
  if (!keyword) throw new ImportError('请输入关键词。')
  if (keyword.length > 80) throw new ImportError('关键词过长。')
  const kind = input.kind == null || input.kind === '' || input.kind === 'all' ? null : input.kind
  if (kind !== null && !isMediaKind(kind)) throw new ImportError('请选择搜索类型。')
  const page = clampPage(input.page)
  const settings = await readSettings(root)
  const concurrency = clampConcurrency(input.concurrency ?? settings.concurrency)
  const sources = (await listSources(root)).filter(source => source.enabled && (kind === null || source.kind === kind))
  const groups = emptyGroups()
  const errors: SourceFault[] = []
  let hasMore = false
  await mapPool(sources, concurrency, async source => {
    if (source.browserRequired) return
    try {
      const opened = await openManager(root, source)
      const searchable = usesPageToken(opened.rule.searchUrl)
      if (page > 1 && !searchable) return
      const list = await withTimeout(opened.manager.search(keyword, page))
      let added = 0
      for (const item of asList(list)) {
        const url = textOf(item.url)
        const name = textOf(item.name)
        if (!url || !name) continue
        added += 1
        groups[source.kind].push({
          sourceId: source.id,
          sourceName: source.name,
          kind: source.kind,
          url,
          name,
          author: textOf(item.author),
          cover: exposeImage(source.id, source.host, textOf(item.cover)),
          chapter: textOf(item.chapter),
          description: textOf(item.description),
          host: source.host
        })
      }
      if (searchable && added > 0) hasMore = true
    } catch (error) {
      errors.push({ sourceId: source.id, sourceName: source.name, message: faultMessage(error) })
    }
  })
  return { groups, errors, page, hasMore }
}

export async function loadDiscoverMap(root: string, sourceId: unknown): Promise<{ groups: DiscoverGroup[] }> {
  const opened = await openReady(root, sourceId)
  const map = await withTimeout(opened.manager.discoverMap())
  const groups = asList(map).map(group => ({
    name: textOf(group.name) || '分类',
    pairs: asList(group.pairs).map(pair => ({
      name: textOf(pair.name) || '未命名',
      value: textOf(pair.value)
    })).filter(pair => pair.value)
  })).filter(group => group.pairs.length > 0)
  return { groups }
}

export async function loadDiscover(root: string, sourceId: unknown, value: unknown, pageValue?: unknown): Promise<{ items: SearchHit[], page: number, hasMore: boolean }> {
  const target = typeof value === 'string' ? value.trim() : ''
  if (!target) throw new ImportError('请选择分类。')
  const page = clampPage(pageValue)
  const opened = await openReady(root, sourceId)
  const canPage = usesPageToken(target) || usesPageToken(opened.rule.discoverUrl) || textOf(opened.rule.discoverNextUrl).length > 0
  if (page > 1 && !canPage) return { items: [], page, hasMore: false }
  const key = `${root}\n${opened.summary.id}\n${target}`
  const saved = page > 1 ? discoverSessions.get(key) : undefined
  const manager = saved?.manager ?? opened.manager
  if (page === 1) rememberDiscover(key, opened.manager)
  const list = await withTimeout(manager.discover(target, page))
  const items: SearchHit[] = []
  for (const item of asList(list)) {
    const url = textOf(item.url)
    const name = textOf(item.name)
    if (!url || !name) continue
    items.push({
      sourceId: opened.summary.id,
      sourceName: opened.summary.name,
      kind: opened.summary.kind,
      url,
      name,
      author: textOf(item.author),
      cover: exposeImage(opened.summary.id, opened.summary.host, textOf(item.cover)),
      chapter: textOf(item.chapter),
      description: textOf(item.description),
      host: opened.summary.host
    })
  }
  return { items, page, hasMore: canPage && items.length > 0 }
}

export async function loadChapters(root: string, sourceId: unknown, url: unknown, pageValue?: unknown): Promise<{ chapters: ChapterRow[], page: number, hasMore: boolean }> {
  const target = typeof url === 'string' ? url.trim() : ''
  if (!target) throw new ImportError('缺少目录地址。')
  const page = clampPage(pageValue)
  const opened = await openReady(root, sourceId)
  const canPage = usesPageToken(opened.rule.chapterUrl)
  if (page > 1 && !canPage) return { chapters: [], page, hasMore: false }
  const list = await withTimeout(opened.manager.getChapter(target, page))
  const chapters = asList(list).map(item => ({
    url: absoluteUrl(textOf(item.url), opened.summary.host),
    name: textOf(item.name) || '未命名',
    cover: exposeImage(opened.summary.id, opened.summary.host, textOf(item.cover)),
    time: textOf(item.time)
  })).filter(item => item.url)
  return { chapters, page, hasMore: canPage && chapters.length > 0 }
}

export async function loadContent(root: string, sourceId: unknown, url: unknown): Promise<{ items: string[], kind: MediaKind }> {
  const target = typeof url === 'string' ? url.trim() : ''
  if (!target) throw new ImportError('缺少内容地址。')
  const opened = await openReady(root, sourceId)
  const list = await withTimeout(opened.manager.getContent(target))
  const items: string[] = []
  for (const item of (Array.isArray(list) ? list : [list]).map(textOf).filter(Boolean)) {
    items.push(await presentContent(opened, item))
  }
  return { items, kind: opened.summary.kind }
}

async function openReady(root: string, sourceId: unknown) {
  if (typeof sourceId !== 'string' || !sourceId) throw new ImportError('请指定源。')
  const { summary, rule } = await readStoredRule(root, sourceId)
  if (!summary.enabled) throw new ImportError('这个源已停用。')
  if (summary.browserRequired) throw new ImportError('当前不支持：这条规则需要浏览器渲染。')
  return { summary, rule, manager: createRuleManager(rule as unknown as Rule) as RuleManager }
}

async function openManager(root: string, source: SourceSummary) {
  const { rule } = await readStoredRule(root, source.id)
  return { summary: source, rule, manager: createRuleManager(rule as unknown as Rule) as RuleManager }
}

function rememberDiscover(key: string, manager: RuleManager) {
  discoverSessions.set(key, { manager, at: Date.now() })
  if (discoverSessions.size <= 40) return
  const oldest = [...discoverSessions.entries()].sort((left, right) => left[1].at - right[1].at)[0]
  if (oldest) discoverSessions.delete(oldest[0])
}

async function presentContent(opened: { summary: SourceSummary, rule: Record<string, unknown>, manager: RuleManager }, item: string) {
  if (opened.summary.kind === 'novel') return item
  let next = item
  if (textOf(opened.rule.contentDecoder)) {
    try {
      const decoded = textOf(await withTimeout(opened.manager.contentDecoder(item)))
      if (/^(https?:|data:|\/\/|\/)/i.test(decoded)) next = decoded
    } catch {
      next = item
    }
  }
  if (next.startsWith('data:')) return next
  const absolute = absoluteUrl(next, opened.summary.host)
  if (!/^https?:\/\//i.test(absolute)) return absolute
  return exposeImage(opened.summary.id, opened.summary.host, absolute)
}

function usesPageToken(value: unknown) {
  return typeof value === 'string' && /\$page|searchPage/.test(value)
}

function clampPage(value: unknown) {
  const number = Number(value)
  if (!Number.isInteger(number) || number < 1) return 1
  return Math.min(50, number)
}

function emptyGroups(): Record<MediaKind, SearchHit[]> {
  return { manga: [], novel: [], video: [], audio: [] }
}

function clampConcurrency(value: unknown) {
  const number = Number(value)
  if (!Number.isInteger(number)) return 4
  return Math.min(8, Math.max(1, number))
}

function withTimeout<T>(promise: Promise<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('请求超时。')), TIMEOUT_MS)
    promise.then(
      value => { clearTimeout(timer); resolve(value) },
      error => { clearTimeout(timer); reject(error) }
    )
  })
}

async function mapPool<T>(items: T[], limit: number, run: (item: T) => Promise<void>) {
  if (items.length === 0) return
  let next = 0
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next
      next += 1
      await run(items[index])
    }
  })
  await Promise.all(workers)
}

function asList(value: unknown): Array<Record<string, unknown>> {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
}

function textOf(value: unknown) {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return ''
}

function faultMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message
  return '这个源没有返回结果。'
}
