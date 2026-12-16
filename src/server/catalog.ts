import { createRuleManager, type RuleManager } from '@any-reader/core'
import type { Rule } from '@any-reader/rule-utils'
import { ImportError, isMediaKind, type MediaKind } from './import-rule.ts'
import { absoluteUrl, exposeImage } from './media.ts'
import { prepareRuleRuntime } from './rule-runtime.ts'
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
  road?: string
}

export type SourceTestStatus = 'ok' | 'fail' | 'skip'

export type SourceTestStage = 'open' | 'search' | 'discover' | 'chapter' | 'content' | 'none'

export interface SourceTestResult {
  id: string
  name: string
  status: SourceTestStatus
  method?: 'search' | 'discover'
  hits?: number
  message?: string
  ms: number
  keyword?: string
  stage?: SourceTestStage
  samples?: string[]
}

const TIMEOUT_MS = 20_000
const TEST_TIMEOUT_MS = 15_000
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

export async function testSources(root: string, input: {
  ids?: unknown
  keyword?: unknown
  concurrency?: unknown
}): Promise<{ results: SourceTestResult[] }> {
  if (!Array.isArray(input.ids) || input.ids.some(id => typeof id !== 'string') || input.ids.length === 0) {
    throw new ImportError('请指定要测试的源。', 400, 'BAD_IDS')
  }
  const ids = [...new Set(input.ids.filter((id): id is string => typeof id === 'string' && /^[\w.-]{1,200}$/.test(id)))]
  if (ids.length === 0) throw new ImportError('请指定要测试的源。', 400, 'BAD_IDS')
  if (ids.length > 40) throw new ImportError('一次最多测试 40 个源。', 400, 'TOO_MANY')

  const settings = await readSettings(root)
  const keyword = typeof input.keyword === 'string' && input.keyword.trim()
    ? input.keyword.trim().slice(0, 40)
    : settings.testKeyword
  const concurrency = clampConcurrency(input.concurrency ?? settings.concurrency)
  const listed = await listSources(root)
  const byId = new Map(listed.map(source => [source.id, source]))
  const targets = ids.map(id => byId.get(id)).filter((source): source is SourceSummary => Boolean(source))
  if (targets.length === 0) throw new ImportError('找不到这个源。', 404, 'SOURCE_NOT_FOUND')

  const results: SourceTestResult[] = []
  await mapPool(targets, concurrency, async source => {
    results.push(await probeSource(root, source, keyword))
  })
  results.sort((left, right) => ids.indexOf(left.id) - ids.indexOf(right.id))
  return { results }
}

async function probeSource(root: string, source: SourceSummary, keyword: string): Promise<SourceTestResult> {
  const started = Date.now()
  const base = { id: source.id, name: source.name, keyword }
  if (source.browserRequired) {
    return {
      ...base,
      status: 'skip',
      stage: 'none',
      message: '当前不支持：这条规则需要浏览器渲染。',
      ms: Date.now() - started
    }
  }

  let rule: Record<string, unknown>
  let manager: RuleManager
  try {
    const opened = await openManager(root, source)
    rule = opened.rule
    manager = opened.manager
  } catch (error) {
    return {
      ...base,
      status: 'fail',
      stage: 'open',
      message: faultMessage(error),
      ms: Date.now() - started
    }
  }

  const searchUrl = textOf(rule.searchUrl)
  const discoverUrl = textOf(rule.discoverUrl)
  if (!searchUrl && !discoverUrl) {
    return {
      ...base,
      status: 'skip',
      stage: 'none',
      message: '没有可测的搜索或发现入口。',
      ms: Date.now() - started
    }
  }

  let searchHits: number | undefined
  let searchSamples: string[] | undefined
  let searchFault: string | undefined
  if (searchUrl) {
    try {
      const list = await withTimeout(manager.search(keyword, 1), TEST_TIMEOUT_MS)
      const hits = namedHits(list)
      searchHits = hits.length
      searchSamples = sampleNames(hits)
    } catch (error) {
      searchFault = faultMessage(error)
      if (!discoverUrl) {
        return {
          ...base,
          status: 'fail',
          method: 'search',
          stage: 'search',
          message: searchFault,
          ms: Date.now() - started
        }
      }
    }
  }

  if (discoverUrl) {
    try {
      const probed = await probeDiscoverList(manager)
      if (searchFault) {
        return {
          ...base,
          status: 'ok',
          method: 'discover',
          stage: 'discover',
          hits: probed.hits,
          samples: probed.samples,
          message: `搜索失败，已改测发现：${searchFault}`,
          ms: Date.now() - started
        }
      }
      const useSearch = searchHits !== undefined
      return {
        ...base,
        status: 'ok',
        method: useSearch ? 'search' : 'discover',
        stage: useSearch ? 'search' : 'discover',
        hits: searchHits ?? probed.hits,
        samples: useSearch ? searchSamples : probed.samples,
        ms: Date.now() - started
      }
    } catch (error) {
      if (searchHits !== undefined) {
        return {
          ...base,
          status: 'fail',
          method: 'discover',
          stage: 'discover',
          hits: searchHits,
          samples: searchSamples,
          message: `搜索可用，发现列表失败：${faultMessage(error)}`,
          ms: Date.now() - started
        }
      }
      return {
        ...base,
        status: 'fail',
        method: 'discover',
        stage: 'discover',
        message: faultMessage(error),
        ms: Date.now() - started
      }
    }
  }

  return {
    ...base,
    status: 'ok',
    method: 'search',
    stage: 'search',
    hits: searchHits || 0,
    samples: searchSamples,
    ms: Date.now() - started
  }
}

/**
 * Run search, categories, category items, detail chapters, and content
 * against a rule that has not been saved. Creation may proceed only when
 * every step returns real data.
 */
export async function verifyRuleChain(input: {
  id: string
  name: string
  kind: MediaKind
  host: string
  browserRequired: boolean
  rule: Record<string, unknown>
  keyword: string
}): Promise<SourceTestResult> {
  const started = Date.now()
  const base = { id: input.id, name: input.name, keyword: input.keyword }
  if (input.browserRequired) {
    return {
      ...base,
      status: 'fail',
      stage: 'none',
      message: '这条规则需要浏览器渲染，服务端无法验证搜索、分类、详情和播放，已拒绝。',
      ms: Date.now() - started
    }
  }

  let manager: RuleManager
  let rule: Record<string, unknown>
  try {
    rule = alignDiscoverRule(input.rule)
    manager = openRule(rule)
  } catch (error) {
    return {
      ...base,
      status: 'fail',
      stage: 'open',
      message: faultMessage(error),
      ms: Date.now() - started
    }
  }

  const problems: string[] = []
  let failedStage: SourceTestStage | undefined
  const note = (stage: SourceTestStage, message: string) => {
    if (!failedStage) failedStage = stage
    problems.push(message)
  }

  let searchHits = 0
  let searchSamples: string[] = []
  let workUrl = ''
  const searchUrl = textOf(rule.searchUrl)
  if (!searchUrl) {
    note('search', '没有搜索入口。')
  } else {
    try {
      const hits = namedHits(await withTimeout(manager.search(input.keyword, 1), TEST_TIMEOUT_MS))
      searchHits = hits.length
      searchSamples = sampleNames(hits)
      workUrl = textOf(hits[0]?.url)
      if (searchHits === 0) note('search', `搜索「${input.keyword}」没有结果。`)
    } catch (error) {
      note('search', `搜索失败：${faultMessage(error)}`)
    }
  }

  let discoverHits = 0
  const discoverUrl = textOf(rule.discoverUrl)
  if (!discoverUrl) {
    note('discover', '没有分类。')
  } else {
    try {
      const value = firstDiscoverValue(await withTimeout(manager.discoverMap(), TEST_TIMEOUT_MS))
      if (!value) {
        note('discover', '没有分类。')
      } else {
        const hits = namedHits(await withTimeout(manager.discover(value, 1), TEST_TIMEOUT_MS))
        discoverHits = hits.length
        if (!workUrl) workUrl = textOf(hits[0]?.url)
        if (discoverHits === 0) note('discover', '分类中没有内容。')
      }
    } catch (error) {
      note('discover', `分类读取失败：${faultMessage(error)}`)
    }
  }

  let chapterCount = 0
  if (!workUrl) {
    if (searchHits > 0 || discoverHits > 0) note('chapter', `详情页没有${chapterNoun(input.kind)}。`)
  } else {
    try {
      const chapters = asList(await withTimeout(manager.getChapter(workUrl, 1), TEST_TIMEOUT_MS))
        .map(item => textOf(item.url))
        .filter(Boolean)
      chapterCount = chapters.length
      if (chapterCount === 0) {
        note('chapter', `详情页没有${chapterNoun(input.kind)}。`)
      } else {
        try {
          const content = await withTimeout(manager.getContent(chapters[0]), TEST_TIMEOUT_MS)
          if (!contentReady(input.kind, content, input.host || textOf(rule.host))) {
            note('content', contentGap(input.kind))
          }
        } catch (error) {
          note('content', `内容读取失败：${faultMessage(error)}`)
        }
      }
    } catch (error) {
      note('chapter', `详情读取失败：${faultMessage(error)}`)
    }
  }

  if (problems.length > 0) {
    return {
      ...base,
      status: 'fail',
      method: 'search',
      stage: failedStage,
      hits: searchHits,
      samples: searchSamples,
      message: problems.join('；'),
      ms: Date.now() - started
    }
  }

  return {
    ...base,
    status: 'ok',
    method: 'search',
    stage: 'content',
    hits: searchHits,
    samples: searchSamples,
    message: `整链通过：搜索 ${searchHits} 条，分类 ${discoverHits} 条，${chapterNoun(input.kind)} ${chapterCount}，${contentNoun(input.kind)}可用。`,
    ms: Date.now() - started
  }
}

function chapterNoun(kind: MediaKind) {
  if (kind === 'video') return '剧集'
  if (kind === 'manga') return '话'
  if (kind === 'audio') return '曲目'
  return '章节'
}

function contentNoun(kind: MediaKind) {
  if (kind === 'video') return '播放'
  if (kind === 'manga') return '图片'
  if (kind === 'audio') return '音频'
  return '正文'
}

function contentGap(kind: MediaKind) {
  if (kind === 'video') return '剧集不能播放：没有取出播放地址。'
  if (kind === 'audio') return '曲目不能播放：没有取出音频地址。'
  if (kind === 'manga') return '没有取出图片地址。'
  return '没有取出正文。'
}

function contentReady(kind: MediaKind, list: unknown, host: string) {
  const values = (Array.isArray(list) ? list : [list]).map(textOf).filter(Boolean)
  if (kind === 'novel') return values.length > 0
  return values.some(item => item.startsWith('data:') || /^https?:\/\//i.test(absoluteUrl(item, host)))
}

async function probeDiscoverList(manager: RuleManager): Promise<{ hits: number, samples: string[] }> {
  const map = await withTimeout(manager.discoverMap(), TEST_TIMEOUT_MS)
  const value = firstDiscoverValue(map)
  if (!value) {
    const groups = asList(map)
    return { hits: groups.length, samples: sampleNames(groups) }
  }
  const list = await withTimeout(manager.discover(value, 1), TEST_TIMEOUT_MS)
  const hits = namedHits(list)
  return { hits: hits.length, samples: sampleNames(hits) }
}

function namedHits(list: unknown) {
  return asList(list).filter(item => textOf(item.url) && textOf(item.name))
}

function sampleNames(items: Array<Record<string, unknown>>, limit = 3) {
  const names: string[] = []
  for (const item of items) {
    const name = textOf(item.name)
    if (!name) continue
    names.push(name)
    if (names.length >= limit) break
  }
  return names
}

function firstDiscoverValue(map: unknown) {
  for (const group of asList(map)) {
    for (const pair of asList(group.pairs)) {
      const value = textOf(pair.value)
      if (value) return value
    }
  }
  return ''
}

export async function loadDiscoverMap(root: string, sourceId: unknown): Promise<{ groups: DiscoverGroup[] }> {
  try {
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
  } catch (error) {
    if (error instanceof ImportError) throw error
    throw new ImportError(faultMessage(error) || '无法读取发现分类。', 502, 'DISCOVER_MAP_FAILED')
  }
}

export async function loadDiscover(root: string, sourceId: unknown, value: unknown, pageValue?: unknown): Promise<{ items: SearchHit[], page: number, hasMore: boolean }> {
  const target = typeof value === 'string' ? value.trim() : ''
  if (!target) throw new ImportError('请选择分类。')
  try {
    const page = clampPage(pageValue)
    const opened = await openReady(root, sourceId)
    const requestUrl = alignDiscoverTarget(target, opened.rule)
    const canPage = usesPageToken(requestUrl) || usesPageToken(opened.rule.discoverUrl) || textOf(opened.rule.discoverNextUrl).length > 0
    if (page > 1 && !canPage) return { items: [], page, hasMore: false }
    const key = `${root}\n${opened.summary.id}\n${requestUrl}`
    const saved = page > 1 ? discoverSessions.get(key) : undefined
    const manager = saved?.manager ?? opened.manager
    if (page === 1) rememberDiscover(key, opened.manager)
    const list = await withTimeout(manager.discover(requestUrl, page))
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
  } catch (error) {
    if (error instanceof ImportError) throw error
    throw new ImportError(faultMessage(error) || '无法读取发现列表。', 502, 'DISCOVER_FAILED')
  }
}

export async function loadChapters(root: string, sourceId: unknown, url: unknown, pageValue?: unknown): Promise<{ chapters: ChapterRow[], page: number, hasMore: boolean }> {
  const target = typeof url === 'string' ? url.trim() : ''
  if (!target) throw new ImportError('缺少目录地址。')
  const page = clampPage(pageValue)
  const opened = await openReady(root, sourceId)
  const canPage = usesPageToken(opened.rule.chapterUrl)
  if (page > 1 && !canPage) return { chapters: [], page, hasMore: false }
  const list = await withTimeout(opened.manager.getChapter(target, page))
  const chapters = asList(list).map(item => {
    const road = textOf(item.road)
    return {
      url: absoluteUrl(textOf(item.url), opened.summary.host),
      name: textOf(item.name) || '未命名',
      cover: exposeImage(opened.summary.id, opened.summary.host, textOf(item.cover)),
      time: textOf(item.time),
      ...(road ? { road } : {})
    }
  }).filter(item => item.url)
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
  const { summary, rule: stored } = await readStoredRule(root, sourceId)
  if (!summary.enabled) throw new ImportError('这个源已停用。')
  if (summary.browserRequired) throw new ImportError('当前不支持：这条规则需要浏览器渲染。')
  const rule = alignDiscoverRule(stored)
  return { summary, rule, manager: openRule(rule) }
}

async function openManager(root: string, source: SourceSummary) {
  const { rule: stored } = await readStoredRule(root, source.id)
  const rule = alignDiscoverRule(stored)
  return { summary: source, rule, manager: openRule(rule) }
}

function openRule(rule: Record<string, unknown>) {
  prepareRuleRuntime()
  return createRuleManager(rule as unknown as Rule) as RuleManager
}

/** Mirror rules often update host/searchUrl but leave absolute discoverUrl on a dead domain. */
function alignDiscoverRule(rule: Record<string, unknown>): Record<string, unknown> {
  const discoverUrl = textOf(rule.discoverUrl)
  if (!discoverUrl || discoverUrl.startsWith('@js:')) return rule
  const preferred = preferredOrigin(rule)
  if (!preferred) return rule

  const origins = new Set<string>()
  for (const line of discoverUrl.split(/\n\s*|&&/)) {
    const part = (line.split('::').pop() || '').trim()
    if (!/^https?:\/\//i.test(part)) continue
    try {
      origins.add(new URL(part).origin)
    } catch {
      // ignore malformed absolute URLs
    }
  }
  if (origins.size !== 1) return rule
  const [only] = origins
  if (!only || only === preferred) return rule
  return { ...rule, discoverUrl: discoverUrl.split(only).join(preferred) }
}

function preferredOrigin(rule: Record<string, unknown>) {
  const searchUrl = textOf(rule.searchUrl)
  if (/^https?:\/\//i.test(searchUrl)) {
    try {
      return new URL(searchUrl).origin
    } catch {
      // fall through to host
    }
  }
  const host = textOf(rule.host)
  if (!host) return ''
  try {
    return new URL(/^https?:\/\//i.test(host) ? host : `http://${host}`).origin
  } catch {
    return ''
  }
}

function alignDiscoverTarget(value: string, rule: Record<string, unknown>) {
  if (!/^https?:\/\//i.test(value)) return value
  const preferred = preferredOrigin(rule)
  if (!preferred) return value
  try {
    const target = new URL(value)
    const preferredUrl = new URL(preferred)
    if (target.hostname === preferredUrl.hostname) return value
    target.protocol = preferredUrl.protocol
    target.host = preferredUrl.host
    return target.toString()
  } catch {
    return value
  }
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

function withTimeout<T>(promise: Promise<T>, ms = TIMEOUT_MS): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('请求超时。')), ms)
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
