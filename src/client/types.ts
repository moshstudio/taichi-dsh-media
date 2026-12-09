export type MediaKind = 'manga' | 'novel' | 'video' | 'audio'
export type SearchScope = 'all' | MediaKind
export type FontSize = 'small' | 'medium' | 'large'
export type ReadingBackground = 'default' | 'soft' | 'dark'
export type LineHeight = 'compact' | 'normal' | 'relaxed'
export type ContentWidth = 'narrow' | 'regular' | 'wide'
export type PrimaryView = 'library' | 'search' | 'novel' | 'manga' | 'video' | 'audio' | 'rules' | 'settings'
export type ReaderName = 'read-novel' | 'read-manga' | 'play-video' | 'play-audio'

export interface MediaSettings {
  concurrency: number
  defaultSearchKind: SearchScope
  fontSize: FontSize
  readingBackground: ReadingBackground
  lineHeight: LineHeight
  contentWidth: ContentWidth
  playbackRate: number
  testKeyword: string
}

export interface Work {
  sourceId: string
  sourceName: string
  kind: MediaKind
  url: string
  name: string
  author: string
  cover: string
  host: string
  progressUrl: string
  progressName: string
  description?: string
}

export interface Chapter {
  url: string
  name: string
  cover: string
  time: string
}

export interface ShelfEntry extends Work {
  openedAt: string
}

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

export interface SourceItem {
  id: string
  name: string
  kind: MediaKind
  enabled: boolean
  host: string
  author: string
  hasScript: boolean
  browserRequired: boolean
}

export interface ChapterOpenOpts {
  chapterPage?: number
  hasMore?: boolean
}

/** Active audio queue. Same shape as a reader session, but it stays off the /read route. */
export interface PlaybackSession {
  work: Work
  chapters: Chapter[]
  index: number
  from: PrimaryView
  chapterPage: number
  hasMore: boolean
}

export type ViewState =
  | { page: PrimaryView }
  | { page: 'catalog', work: Work, from: PrimaryView, resume: boolean }
  | {
    page: ReaderName
    work: Work
    chapters: Chapter[]
    index: number
    from: PrimaryView
    chapterPage: number
    hasMore: boolean
  }

export interface Shell {
  settings: MediaSettings
  dataDir: string
  pendingDiscoverId: string | null
  nowPlaying: PlaybackSession | null
  updateSettings: (patch: Partial<MediaSettings>) => Promise<void>
  openWork: (work: Work, from: PrimaryView, resume?: boolean) => void
  openChapter: (work: Work, chapters: Chapter[], index: number, from: PrimaryView, opts?: ChapterOpenOpts) => void
  clearNowPlaying: () => void
  shiftNowPlaying: (delta: number) => void
  jumpNowPlaying: (index: number) => void
  back: () => void
  go: (page: PrimaryView) => void
  openDiscover: (kind: MediaKind, sourceId: string) => void
  clearPendingDiscover: () => void
}

export const KIND_KEY: Record<MediaKind, string> = {
  manga: 'kindManga',
  novel: 'kindNovel',
  video: 'kindVideo',
  audio: 'kindAudio'
}

export const TITLE_KEY: Record<ViewState['page'], string> = {
  library: 'titleLibrary',
  search: 'titleSearch',
  novel: 'titleNovel',
  manga: 'titleManga',
  video: 'titleVideo',
  audio: 'titleAudio',
  rules: 'titleRules',
  settings: 'titleSettings',
  catalog: 'titleCatalog',
  'read-novel': 'titleReadNovel',
  'read-manga': 'titleReadManga',
  'play-video': 'titlePlayVideo',
  'play-audio': 'titlePlayAudio'
}

export const FONT_PX: Record<FontSize, number> = {
  small: 18,
  medium: 22,
  large: 26
}

export const LINE_HEIGHT: Record<LineHeight, number> = {
  compact: 1.6,
  normal: 1.9,
  relaxed: 2.3
}

export const CONTENT_WIDTH: Record<ContentWidth, number> = {
  narrow: 680,
  regular: 860,
  wide: 1080
}

export function readerFor(kind: MediaKind): ReaderName {
  if (kind === 'manga') return 'read-manga'
  if (kind === 'video') return 'play-video'
  if (kind === 'audio') return 'play-audio'
  return 'read-novel'
}

export function workFromHit(hit: SearchHit): Work {
  return {
    sourceId: hit.sourceId,
    sourceName: hit.sourceName,
    kind: hit.kind,
    url: hit.url,
    name: hit.name,
    author: hit.author,
    cover: hit.cover,
    host: hit.host,
    progressUrl: '',
    progressName: '',
    description: hit.description.trim() || undefined
  }
}

export function emptyWork(partial: Work): Work {
  return partial
}
