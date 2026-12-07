import React from 'react'
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from './api.ts'
import { LocaleProvider, useLocale } from './locale-context.tsx'
import { en } from './locale/en.ts'
import { zh } from './locale/zh.ts'
import { AudioPlayer } from './pages/player-audio.tsx'
import { CatalogPage } from './pages/catalog.tsx'
import { DiscoverPage } from './pages/discover.tsx'
import { LibraryPage } from './pages/library.tsx'
import { NovelReader } from './pages/reader-novel.tsx'
import { MangaReader } from './pages/reader-manga.tsx'
import { RulesPage } from './pages/rules.tsx'
import { SearchPage } from './pages/search.tsx'
import { SettingsPage } from './pages/settings.tsx'
import { VideoPlayer } from './pages/player-video.tsx'
import { ensureStyles } from './styles.ts'
import type { Chapter, MediaSettings, PrimaryView, Shell, ViewState, Work } from './types.ts'
import { TITLE_KEY } from './types.ts'
import { IconButton, readingBackgroundClass } from './ui.tsx'

const DEFAULT_SETTINGS: MediaSettings = {
  concurrency: 4,
  defaultSearchKind: 'all',
  fontSize: 'medium',
  readingBackground: 'default',
  playbackRate: 1
}

const NS = 'taichi-dsh-media'

const REQUIRED_PRIMITIVES = [
  'Button',
  'Input',
  'Modal',
  'Switch',
  'Toast',
  'SegmentedTabs',
  'IconLikeOutlineRegular',
  'IconSearchOutlineRegular',
  'IconListPenOutlineRegular',
  'IconBrowseOutlineRegular',
  'IconPlayOutlineRegular',
  'IconMicrophoneOutlineRegular',
  'IconCodeOutlineRegular',
  'IconSettingsOutlineRegular',
  'IconChevronLeftOutlineRegular',
  'IconChevronRightOutlineRegular',
  'IconNewChatOutlineRegular',
  'IconLoadingOutlineRegular',
  'IconWarningOutlineRegular',
  'IconArchiveOutlineRegular',
  'IconTrashOutlineRegular'
] as const

const PRIMARY_PAGES: PrimaryView[] = ['library', 'search', 'novel', 'manga', 'video', 'audio', 'rules', 'settings']

type NavItem = {
  id: PrimaryView
  labelKey: string
  Icon: (props: { size?: number }) => React.JSX.Element
}

type CatalogKeep = {
  work: Work
  from: PrimaryView
  resume: boolean
}

function navItems(): NavItem[] {
  return [
    { id: 'library', labelKey: 'navLibrary', Icon: primitives.IconLikeOutlineRegular },
    { id: 'search', labelKey: 'navSearch', Icon: primitives.IconSearchOutlineRegular },
    { id: 'novel', labelKey: 'navNovel', Icon: primitives.IconListPenOutlineRegular },
    { id: 'manga', labelKey: 'navManga', Icon: primitives.IconBrowseOutlineRegular },
    { id: 'video', labelKey: 'navVideo', Icon: primitives.IconPlayOutlineRegular },
    { id: 'audio', labelKey: 'navAudio', Icon: primitives.IconMicrophoneOutlineRegular },
    { id: 'rules', labelKey: 'navRules', Icon: primitives.IconCodeOutlineRegular },
    { id: 'settings', labelKey: 'navSettings', Icon: primitives.IconSettingsOutlineRegular }
  ]
}

type PanelProps = {
  service?: unknown
  entry?: unknown
  conversation?: React.ReactNode
}

type Translate = (key: string, vars?: Record<string, string | number>) => string

function missingPrimitives(mod: Record<string, unknown>): string[] {
  return REQUIRED_PRIMITIVES.filter(name => mod[name] === undefined)
}

function rememberPrimary(visited: Set<PrimaryView>, page: PrimaryView): Set<PrimaryView> {
  if (visited.has(page)) return visited
  const next = new Set(visited)
  next.add(page)
  return next
}

function BusinessPanel({ conversation }: PanelProps) {
  const { t } = useLocale()
  const [view, setView] = React.useState<ViewState>({ page: 'library' })
  const [visited, setVisited] = React.useState<Set<PrimaryView>>(() => new Set(['library']))
  const [catalogKeep, setCatalogKeep] = React.useState<CatalogKeep | null>(null)
  const [settings, setSettings] = React.useState<MediaSettings>(DEFAULT_SETTINGS)
  const [dataDir, setDataDir] = React.useState('')
  const [showAi, setShowAi] = React.useState(false)
  const [pendingDiscoverId, setPendingDiscoverId] = React.useState<string | null>(null)
  const viewRef = React.useRef(view)
  viewRef.current = view

  React.useEffect(() => {
    let cancelled = false
    api<{ settings: MediaSettings, dataDir?: string }>('/settings')
      .then(body => {
        if (cancelled || !body.settings) return
        setSettings(body.settings)
        setDataDir(body.dataDir || '')
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const shell = React.useMemo<Shell>(() => ({
    settings,
    dataDir,
    pendingDiscoverId,
    async updateSettings(patch) {
      const body = await api<{ settings: MediaSettings, dataDir?: string }>('/settings', {
        method: 'POST',
        body: JSON.stringify(patch)
      })
      setSettings(body.settings)
      if (body.dataDir) setDataDir(body.dataDir)
    },
    openWork(work, from, resume = false) {
      setVisited(current => rememberPrimary(current, from))
      setCatalogKeep({ work, from, resume })
      setView({ page: 'catalog', work, from, resume })
    },
    openChapter(work, chapters, index, from) {
      const page = work.kind === 'manga'
        ? 'read-manga'
        : work.kind === 'video'
          ? 'play-video'
          : work.kind === 'audio'
            ? 'play-audio'
            : 'read-novel'
      setCatalogKeep({ work, from, resume: false })
      setView({ page, work, chapters, index, from })
    },
    back() {
      const current = viewRef.current
      if (current.page === 'catalog') {
        setCatalogKeep(null)
        setView({ page: current.from })
        return
      }
      if (current.page === 'read-novel' || current.page === 'read-manga' || current.page === 'play-video' || current.page === 'play-audio') {
        setCatalogKeep({ work: current.work, from: current.from, resume: false })
        setView({ page: 'catalog', work: current.work, from: current.from, resume: false })
      }
    },
    go(page) {
      setCatalogKeep(null)
      setVisited(current => rememberPrimary(current, page))
      setView({ page })
    },
    openDiscover(kind, sourceId) {
      setPendingDiscoverId(sourceId)
      setCatalogKeep(null)
      setVisited(current => rememberPrimary(current, kind))
      setView({ page: kind })
    },
    clearPendingDiscover() {
      setPendingDiscoverId(null)
    }
  }), [settings, dataDir, pendingDiscoverId])

  const primary = isPrimary(view) ? view.page : null
  const railCurrent = primary ?? (
    view.page === 'catalog' || isReader(view) ? view.from : null
  )
  const reading = view.page === 'read-novel' || view.page === 'read-manga'
  const bgClass = reading ? readingBackgroundClass(settings.readingBackground) : ''
  const heading = view.page === 'catalog'
    ? view.work.name
    : isReader(view)
      ? view.chapters[view.index]?.name || view.work.name
      : t(TITLE_KEY[view.page])
  const canShowAi = Boolean(conversation)
  const items = navItems()
  const showCatalog = Boolean(catalogKeep) && (view.page === 'catalog' || isReader(view))
  const catalogActive = view.page === 'catalog'

  return (
    <div className={['tdm-root', bgClass].filter(Boolean).join(' ')}>
      <nav className="tdm-rail" aria-label={t('navAria')}>
        <div className="tdm-rail__brand">{t('brand')}</div>
        {items.map(item => (
          <button
            key={item.id}
            type="button"
            className="tdm-rail__item"
            aria-current={railCurrent === item.id ? 'page' : undefined}
            onClick={() => shell.go(item.id)}
          >
            <item.Icon size={18} />
            <span>{t(item.labelKey)}</span>
          </button>
        ))}
      </nav>
      <div className="tdm-main">
        <div className="tdm-stage">
          <header className="tdm-toolbar" data-dsh-workbench-toolbar="">
            {primary === null ? (
              <IconButton
                variant="outline"
                label={t('back')}
                icon={<primitives.IconChevronLeftOutlineRegular size={14} />}
                onClick={() => shell.back()}
              />
            ) : null}
            <h1 className="tdm-toolbar__title">{heading}</h1>
            <div className="tdm-toolbar__actions">
              {canShowAi ? (
                <IconButton
                  variant={showAi ? 'primary' : 'outline'}
                  label={showAi ? t('aiAssistHide') : t('aiAssist')}
                  pressed={showAi}
                  icon={<primitives.IconNewChatOutlineRegular size={14} />}
                  onClick={() => setShowAi(current => !current)}
                />
              ) : null}
            </div>
          </header>
          <div className="tdm-body">
            {visited.has('library') ? (
              <div className="tdm-page-slot" hidden={primary !== 'library'}>
                <LibraryPage shell={shell} from="library" active={primary === 'library'} />
              </div>
            ) : null}
            {visited.has('search') ? (
              <div className="tdm-page-slot" hidden={primary !== 'search'}>
                <SearchPage shell={shell} from="search" />
              </div>
            ) : null}
            {visited.has('novel') ? (
              <div className="tdm-page-slot" hidden={primary !== 'novel'}>
                <DiscoverPage kind="novel" shell={shell} from="novel" active={primary === 'novel'} />
              </div>
            ) : null}
            {visited.has('manga') ? (
              <div className="tdm-page-slot" hidden={primary !== 'manga'}>
                <DiscoverPage kind="manga" shell={shell} from="manga" active={primary === 'manga'} />
              </div>
            ) : null}
            {visited.has('video') ? (
              <div className="tdm-page-slot" hidden={primary !== 'video'}>
                <DiscoverPage kind="video" shell={shell} from="video" active={primary === 'video'} />
              </div>
            ) : null}
            {visited.has('audio') ? (
              <div className="tdm-page-slot" hidden={primary !== 'audio'}>
                <DiscoverPage kind="audio" shell={shell} from="audio" active={primary === 'audio'} />
              </div>
            ) : null}
            {visited.has('rules') ? (
              <div className="tdm-page-slot" hidden={primary !== 'rules'}>
                <RulesPage shell={shell} active={primary === 'rules'} />
              </div>
            ) : null}
            {visited.has('settings') ? (
              <div className="tdm-page-slot" hidden={primary !== 'settings'}>
                <SettingsPage shell={shell} />
              </div>
            ) : null}

            {showCatalog && catalogKeep ? (
              <div
                className="tdm-page-slot"
                hidden={!catalogActive}
              >
                <CatalogPage
                  key={`${catalogKeep.work.sourceId}:${catalogKeep.work.url}`}
                  shell={shell}
                  work={catalogKeep.work}
                  from={catalogKeep.from}
                  resume={catalogActive ? catalogKeep.resume : false}
                />
              </div>
            ) : null}

            {view.page === 'read-novel' ? (
              <div className="tdm-page-slot">
                <NovelReader shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
              </div>
            ) : null}
            {view.page === 'read-manga' ? (
              <div className="tdm-page-slot">
                <MangaReader shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
              </div>
            ) : null}
            {view.page === 'play-video' ? (
              <div className="tdm-page-slot">
                <VideoPlayer shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
              </div>
            ) : null}
            {view.page === 'play-audio' ? (
              <div className="tdm-page-slot">
                <AudioPlayer shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
              </div>
            ) : null}
          </div>
        </div>
        {showAi && conversation ? (
          <aside className="tdm-conversation">{conversation}</aside>
        ) : null}
      </div>
    </div>
  )
}

function PanelHost(props: PanelProps & { t: Translate }) {
  return (
    <LocaleProvider t={props.t}>
      <BusinessPanel {...props} />
    </LocaleProvider>
  )
}

function isPrimary(view: ViewState): view is { page: PrimaryView } {
  return PRIMARY_PAGES.includes(view.page as PrimaryView)
}

function isReader(view: ViewState): view is { page: 'read-novel' | 'read-manga' | 'play-video' | 'play-audio', work: Work, chapters: Chapter[], index: number, from: PrimaryView } {
  return view.page === 'read-novel' || view.page === 'read-manga' || view.page === 'play-video' || view.page === 'play-audio'
}

export const inject = ['desktopWorkbenches', 'locale']

export function apply(ctx: {
  effect: (factory: () => (() => void) | void, label?: string) => void
  locale: {
    register: (namespace: string, dicts: { zh: Record<string, string>, en: Record<string, string> }) => unknown
    bind: (namespace: string) => Translate
  }
  desktopWorkbenches: {
    register: (
      options: {
        title: string
        description?: string
        customFrame?: boolean
        headerLayout?: 'default' | 'compact'
      },
      panel: (props: PanelProps) => React.ReactNode
    ) => () => void
  }
}) {
  ensureStyles()

  const gaps = missingPrimitives(primitives as unknown as Record<string, unknown>)
  if (gaps.length > 0) {
    console.error(`[taichi-dsh-media] missing primitives: ${gaps.join(', ')}`)
    return
  }

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'taichi-dsh-media: dictionaries')
  const t = ctx.locale.bind(NS)

  ctx.effect(() => ctx.desktopWorkbenches.register({
    title: t('brand'),
    description: t('brandDescription'),
    customFrame: true,
    headerLayout: 'compact'
  }, props => <PanelHost {...props} t={t} />), 'taichi-dsh-media: workbench')
}
