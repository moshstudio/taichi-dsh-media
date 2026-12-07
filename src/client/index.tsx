import React from 'react'
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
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
import { IconButton } from './ui.tsx'

const DEFAULT_SETTINGS: MediaSettings = {
  concurrency: 4,
  defaultSearchKind: 'all',
  fontSize: 'medium',
  readingBackground: 'default',
  lineHeight: 'normal',
  contentWidth: 'regular',
  playbackRate: 1,
  testKeyword: '测试'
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
  'IconSparkleRegular',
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

type WorkbenchWorkspace = {
  workspaceId: string
  title?: string
}

type WorkbenchEntry = {
  id?: string
}

type WorkbenchService = {
  ready?: boolean
  blocked?: boolean
  state: {
    active: string | null
    sessionBindings: Record<string, string>
  }
  run: (promise: Promise<unknown>) => void
  currentSession: () => string | null | undefined
  defaultWorkspace: (owner?: string | null) => WorkbenchWorkspace | undefined
  visibleWorkspaces: (owner?: string | null) => WorkbenchWorkspace[]
  newSession: (workspaceId?: string) => Promise<unknown>
  newWorkspaceSession: () => Promise<unknown>
  subscribe: (listener: () => void) => () => void
  ctx?: {
    sessions?: {
      list: {
        subscribe: (listener: () => void) => () => void
        getSnapshot: () => unknown
      }
    }
    workspaces?: {
      list: {
        subscribe: (listener: () => void) => () => void
        getSnapshot: () => { items?: WorkbenchWorkspace[] }
      }
    }
  }
}

type PanelProps = {
  service?: WorkbenchService
  entry?: WorkbenchEntry
  conversation?: React.ReactNode
  active?: boolean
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

function useWorkbenchSession(service?: WorkbenchService, entry?: WorkbenchEntry) {
  const subscribe = React.useCallback((listener: () => void) => {
    if (!service) return () => {}
    const unsubService = service.subscribe(listener)
    const unsubSessions = service.ctx?.sessions?.list.subscribe(listener)
    const unsubWorkspaces = service.ctx?.workspaces?.list.subscribe(listener)
    return () => {
      unsubService()
      unsubSessions?.()
      unsubWorkspaces?.()
    }
  }, [service])

  const getSnapshot = React.useCallback(() => {
    const owner = entry?.id || service?.state.active || null
    const sessionId = service?.currentSession() || null
    const bound = Boolean(owner && sessionId && service?.state.sessionBindings[sessionId] === owner)
    const workspaces = service?.visibleWorkspaces(owner) || []
    const defaultId = service?.defaultWorkspace(owner)?.workspaceId || workspaces[0]?.workspaceId || ''
    return JSON.stringify({
      owner,
      sessionId,
      bound,
      ready: service?.ready !== false,
      blocked: service?.blocked === true,
      defaultId,
      workspaces: workspaces.map(item => [item.workspaceId, item.title || item.workspaceId])
    })
  }, [entry?.id, service])

  const raw = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return React.useMemo(() => {
    const parsed = JSON.parse(raw) as {
      owner: string | null
      sessionId: string | null
      bound: boolean
      ready: boolean
      blocked: boolean
      defaultId: string
      workspaces: Array<[string, string]>
    }
    return {
      hasSession: parsed.bound,
      ready: parsed.ready,
      blocked: parsed.blocked,
      defaultWorkspaceId: parsed.defaultId,
      workspaces: parsed.workspaces.map(([workspaceId, title]) => ({ workspaceId, title }))
    }
  }, [raw])
}

function ConversationStart({
  service,
  workspaces,
  defaultWorkspaceId,
  disabled
}: {
  service: WorkbenchService
  workspaces: WorkbenchWorkspace[]
  defaultWorkspaceId: string
  disabled: boolean
}) {
  const { t } = useLocale()
  const [workspaceId, setWorkspaceId] = React.useState(defaultWorkspaceId)
  const [busy, setBusy] = React.useState(false)
  const chosen = workspaces.find(item => item.workspaceId === workspaceId) || workspaces[0]

  React.useEffect(() => {
    if (!workspaces.some(item => item.workspaceId === workspaceId)) {
      setWorkspaceId(defaultWorkspaceId || workspaces[0]?.workspaceId || '')
    }
  }, [defaultWorkspaceId, workspaceId, workspaces])

  const start = (action: () => Promise<unknown>) => {
    if (busy || disabled) return
    setBusy(true)
    service.run(action().finally(() => setBusy(false)))
  }

  return (
    <div className="tdm-conversation-empty">
      <h2>{t('chatStartTitle')}</h2>
      <p>{t('chatStartHint')}</p>
      {chosen ? (
        <div className="tdm-conversation-empty__workspace">
          <label htmlFor="tdm-chat-workspace">{t('chatUseWorkspace')}</label>
          <div className="tdm-conversation-empty__row">
            <select
              id="tdm-chat-workspace"
              aria-label={t('chatUseWorkspace')}
              value={chosen.workspaceId}
              disabled={disabled || busy}
              onChange={event => setWorkspaceId(event.target.value)}
            >
              {workspaces.map(item => (
                <option key={item.workspaceId} value={item.workspaceId}>
                  {item.title || item.workspaceId}
                </option>
              ))}
            </select>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={disabled || busy}
              onClick={() => start(() => service.newSession(chosen.workspaceId))}
            >
              {busy ? t('chatStarting') : t('chatStart')}
            </Button>
          </div>
        </div>
      ) : null}
      <div className="tdm-conversation-empty__new">
        <p>{chosen ? t('chatNewWorkspaceHint') : t('chatPickWorkspaceHint')}</p>
        <Button
          type="button"
          variant={chosen ? 'outline' : 'primary'}
          size="sm"
          disabled={disabled || busy}
          onClick={() => start(() => service.newWorkspaceSession())}
        >
          {busy ? t('chatStarting') : t('chatNewWorkspace')}
        </Button>
      </div>
    </div>
  )
}

function BusinessPanel({ conversation, service, entry }: PanelProps) {
  const { t } = useLocale()
  const [view, setView] = React.useState<ViewState>({ page: 'library' })
  const [visited, setVisited] = React.useState<Set<PrimaryView>>(() => new Set(['library']))
  const [catalogKeep, setCatalogKeep] = React.useState<CatalogKeep | null>(null)
  const [settings, setSettings] = React.useState<MediaSettings>(DEFAULT_SETTINGS)
  const [dataDir, setDataDir] = React.useState('')
  const [showAi, setShowAi] = React.useState(false)
  const [pendingDiscoverId, setPendingDiscoverId] = React.useState<string | null>(null)
  const [novelChromeOpen, setNovelChromeOpen] = React.useState(false)
  const viewRef = React.useRef(view)
  viewRef.current = view
  const session = useWorkbenchSession(service, entry)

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

  React.useEffect(() => {
    if (view.page !== 'read-novel') setNovelChromeOpen(false)
  }, [view.page])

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
    },
    setNovelChromeOpen
  }), [settings, dataDir, pendingDiscoverId])

  const primary = isPrimary(view) ? view.page : null
  const railCurrent = primary ?? (
    view.page === 'catalog' || isReader(view) ? view.from : null
  )
  const immerse = isReader(view)
  const heading = view.page === 'catalog'
    ? view.work.name
    : immerse
      ? view.chapters[view.index]?.name || view.work.name
      : t(TITLE_KEY[view.page])
  const canShowAi = Boolean(conversation) || Boolean(service)
  const items = navItems()
  const showCatalog = Boolean(catalogKeep) && (view.page === 'catalog' || immerse)
  const catalogActive = view.page === 'catalog'
  const toolbarClass = [
    'tdm-toolbar',
    immerse ? 'tdm-toolbar--immerse' : '',
    view.page === 'read-novel' || view.page === 'read-manga' || view.page === 'play-audio' || view.page === 'play-video'
      ? 'tdm-toolbar--immerse-hide-title'
      : ''
  ].filter(Boolean).join(' ')
  const immerseSlot = 'tdm-page-slot tdm-page-slot--immerse'
  const rootClass = [
    'tdm-root',
    view.page === 'read-novel' && !novelChromeOpen ? 'tdm-root--reader-chrome-off' : ''
  ].filter(Boolean).join(' ')

  return (
    <div className={rootClass}>
      <nav className="tdm-rail" aria-label={t('navAria')}>
        <div className="tdm-rail__brand">{t('brand')}</div>
        {items.map(item => (
          <button
            key={item.id}
            type="button"
            className="tdm-rail__item"
            aria-current={railCurrent === item.id ? 'page' : undefined}
            aria-label={t(item.labelKey)}
            onClick={() => shell.go(item.id)}
          >
            <item.Icon size={18} />
            <span className="tdm-rail__item-label">{t(item.labelKey)}</span>
          </button>
        ))}
      </nav>
      <div className="tdm-shell">
        <header className={toolbarClass} data-dsh-workbench-toolbar="">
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
                icon={<primitives.IconSparkleRegular size={14} />}
                onClick={() => setShowAi(current => !current)}
              />
            ) : null}
          </div>
        </header>
        <div className="tdm-main">
          <div className="tdm-stage">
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
                <div className={immerseSlot}>
                  <NovelReader shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
                </div>
              ) : null}
              {view.page === 'read-manga' ? (
                <div className={immerseSlot}>
                  <MangaReader shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
                </div>
              ) : null}
              {view.page === 'play-video' ? (
                <div className={immerseSlot}>
                  <VideoPlayer shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
                </div>
              ) : null}
              {view.page === 'play-audio' ? (
                <div className={immerseSlot}>
                  <AudioPlayer shell={shell} work={view.work} chapters={view.chapters} index={view.index} from={view.from} />
                </div>
              ) : null}
            </div>
          </div>
          {canShowAi ? (
            <aside
              className="tdm-conversation"
              hidden={!showAi}
              aria-hidden={!showAi}
            >
              {session.hasSession || !service ? null : (
                <ConversationStart
                  service={service}
                  workspaces={session.workspaces}
                  defaultWorkspaceId={session.defaultWorkspaceId}
                  disabled={!session.ready || session.blocked}
                />
              )}
              {conversation}
            </aside>
          ) : null}
        </div>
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
