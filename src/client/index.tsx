import React from 'react'
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { AliveScope, useAliveController } from 'react-activation'
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom'
import { api } from './api.ts'
import { LocaleProvider, useLocale } from './locale-context.tsx'
import { en } from './locale/en.ts'
import { zh } from './locale/zh.ts'
import { ensureStyles } from './styles.ts'
import { dedupeChapters } from './chapters.ts'
import { useFillChapters } from './reader/use-fill-chapters.ts'
import {
  AppRoutes,
  catalogCacheId,
  isCatalogState,
  isReadState,
  primaryPath,
  readerCacheId,
  sameWork,
  type CatalogRouteState,
  type ReadRouteState
} from './routes.tsx'
import type { ChapterOpenOpts, MediaKind, MediaSettings, PlaybackSession, PrimaryView, Shell, Work } from './types.ts'
import { TITLE_KEY } from './types.ts'
import { IconButton } from './ui.tsx'
import { MusicBar } from './pages/music-bar.tsx'

const KIND_PAGES: MediaKind[] = ['novel', 'manga', 'video', 'audio']

function isKindPage(page: PrimaryView): page is MediaKind {
  return (KIND_PAGES as string[]).includes(page)
}

type Park =
  | { pathname: '/catalog', state: CatalogRouteState }
  | { pathname: '/read', state: ReadRouteState }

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
  'Menu',
  'Modal',
  'Switch',
  'Toast',
  'SegmentedTabs',
  'SegmentedControl',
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

function navItems(): NavItem[] {
  return [
    { id: 'library', labelKey: 'navLibrary', Icon: primitives.IconArchiveOutlineRegular },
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

function dropIdsLater(dropById: (id: string) => Promise<boolean>, ids: string[]) {
  if (ids.length === 0) return
  window.setTimeout(() => {
    ids.forEach(id => { void dropById(id) })
  }, 0)
}

function workCacheIds(work: Work): string[] {
  return [catalogCacheId(work), readerCacheId(work)]
}

function sessionKind(pathname: string, state: unknown): MediaKind | null {
  if (pathname === '/catalog' && isCatalogState(state)) return state.work.kind
  if (pathname === '/read' && isReadState(state)) return state.work.kind
  return null
}

function primaryFromPath(pathname: string): PrimaryView | null {
  const page = pathname.replace(/^\//, '') as PrimaryView
  return PRIMARY_PAGES.includes(page) ? page : null
}

function BusinessPanel({ conversation, service, entry }: PanelProps) {
  const { t } = useLocale()
  const navigate = useNavigate()
  const location = useLocation()
  const { dropById } = useAliveController()
  const [settings, setSettings] = React.useState<MediaSettings>(DEFAULT_SETTINGS)
  const [dataDir, setDataDir] = React.useState('')
  const [showAi, setShowAi] = React.useState(false)
  const [pendingDiscoverId, setPendingDiscoverId] = React.useState<string | null>(null)
  const [nowPlaying, setNowPlaying] = React.useState<PlaybackSession | null>(null)
  const locationRef = React.useRef(location)
  locationRef.current = location
  const navigateRef = React.useRef(navigate)
  navigateRef.current = navigate
  const dropRef = React.useRef(dropById)
  dropRef.current = dropById
  const parksRef = React.useRef<Partial<Record<MediaKind, Park>>>({})
  const nowPlayingRef = React.useRef<PlaybackSession | null>(null)
  nowPlayingRef.current = nowPlaying
  const fillRef = React.useRef<(recipe: (current: ReadRouteState) => ReadRouteState) => void>(() => {})
  const fillAudioRef = React.useRef<(recipe: (current: PlaybackSession) => PlaybackSession) => void>(() => {})
  const session = useWorkbenchSession(service, entry)
  const readState = location.pathname === '/read' && isReadState(location.state) ? location.state : null
  const catalogState = location.pathname === '/catalog' && isCatalogState(location.state) ? location.state : null

  fillRef.current = recipe => {
    const current = locationRef.current
    if (current.pathname !== '/read' || !isReadState(current.state)) return
    const next = recipe(current.state)
    if (next === current.state) return
    parksRef.current[next.work.kind] = { pathname: '/read', state: next }
    navigateRef.current('/read', { replace: true, state: next })
  }

  fillAudioRef.current = recipe => {
    const current = nowPlayingRef.current
    if (!current) return
    const next = recipe(current)
    if (next === current) return
    nowPlayingRef.current = next
    setNowPlaying(next)
  }

  useFillChapters(readState, fillRef)
  useFillChapters(nowPlaying, fillAudioRef)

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
      const previous = parksRef.current[work.kind]
      const state: CatalogRouteState = { work, from, resume }
      parksRef.current[work.kind] = { pathname: '/catalog', state }
      navigateRef.current('/catalog', { state })
      if (previous && !sameWork(previous.state.work, work)) {
        dropIdsLater(dropRef.current, workCacheIds(previous.state.work))
      }
    },
    nowPlaying,
    openChapter(work, chapters, index, from, opts?: ChapterOpenOpts) {
      if (work.kind === 'audio') {
        const previous = parksRef.current.audio
        const current = nowPlayingRef.current
        const base = current && sameWork(current.work, work) ? current : null
        const chapterPage = opts?.chapterPage ?? (base ? base.chapterPage : 1)
        const hasMore = opts?.hasMore ?? (base ? base.hasMore : false)
        const nextChapters = base
          ? (base.chapters.length >= chapters.length ? base.chapters : dedupeChapters([...base.chapters, ...chapters]))
          : chapters
        const targetUrl = chapters[index]?.url
        const found = targetUrl ? nextChapters.findIndex(chapter => chapter.url === targetUrl) : -1
        const nextIndex = found >= 0 ? found : Math.min(index, Math.max(0, nextChapters.length - 1))
        const chapter = nextChapters[nextIndex]
        const state: PlaybackSession = {
          work: chapter ? { ...work, progressUrl: chapter.url, progressName: chapter.name } : work,
          chapters: nextChapters,
          index: nextIndex,
          from,
          chapterPage,
          hasMore
        }
        nowPlayingRef.current = state
        setNowPlaying(state)
        parksRef.current.audio = {
          pathname: '/catalog',
          state: { work: state.work, from, resume: false }
        }
        if (previous && !sameWork(previous.state.work, work)) {
          dropIdsLater(dropRef.current, workCacheIds(previous.state.work))
        }
        return
      }
      const previous = parksRef.current[work.kind]
      const loc = locationRef.current
      const live = loc.pathname === '/read' && isReadState(loc.state) && sameWork(loc.state.work, work) ? loc.state : null
      const parked = previous?.pathname === '/read' && sameWork(previous.state.work, work) ? previous.state : null
      const base = live || parked
      const chapterPage = opts?.chapterPage ?? (base ? base.chapterPage : 1)
      const hasMore = opts?.hasMore ?? (base ? base.hasMore : false)
      const nextChapters = base
        ? (base.chapters.length >= chapters.length ? base.chapters : dedupeChapters([...base.chapters, ...chapters]))
        : chapters
      const targetUrl = chapters[index]?.url
      const found = targetUrl ? nextChapters.findIndex(chapter => chapter.url === targetUrl) : -1
      const nextIndex = found >= 0 ? found : Math.min(index, Math.max(0, nextChapters.length - 1))
      const state: ReadRouteState = { work, chapters: nextChapters, index: nextIndex, from, chapterPage, hasMore }
      parksRef.current[work.kind] = { pathname: '/read', state }
      navigateRef.current('/read', { state })
      if (previous && !sameWork(previous.state.work, work)) {
        dropIdsLater(dropRef.current, workCacheIds(previous.state.work))
      }
    },
    clearNowPlaying() {
      nowPlayingRef.current = null
      setNowPlaying(null)
    },
    shiftNowPlaying(delta) {
      const current = nowPlayingRef.current
      if (!current) return
      const nextIndex = current.index + delta
      const chapter = current.chapters[nextIndex]
      if (!chapter) return
      const state: PlaybackSession = {
        ...current,
        index: nextIndex,
        work: { ...current.work, progressUrl: chapter.url, progressName: chapter.name }
      }
      nowPlayingRef.current = state
      setNowPlaying(state)
      parksRef.current.audio = {
        pathname: '/catalog',
        state: { work: state.work, from: state.from, resume: false }
      }
    },
    jumpNowPlaying(index) {
      const current = nowPlayingRef.current
      if (!current || index === current.index) return
      const chapter = current.chapters[index]
      if (!chapter) return
      const state: PlaybackSession = {
        ...current,
        index,
        work: { ...current.work, progressUrl: chapter.url, progressName: chapter.name }
      }
      nowPlayingRef.current = state
      setNowPlaying(state)
      parksRef.current.audio = {
        pathname: '/catalog',
        state: { work: state.work, from: state.from, resume: false }
      }
    },
    back() {
      const loc = locationRef.current
      if (loc.pathname === '/catalog' && isCatalogState(loc.state)) {
        const { work, from } = loc.state
        delete parksRef.current[work.kind]
        navigateRef.current(primaryPath(from))
        dropIdsLater(dropRef.current, workCacheIds(work))
        return
      }
      if (loc.pathname === '/read' && isReadState(loc.state)) {
        const state: CatalogRouteState = { work: loc.state.work, from: loc.state.from, resume: false }
        parksRef.current[state.work.kind] = { pathname: '/catalog', state }
        navigateRef.current('/catalog', { state })
      }
    },
    go(page) {
      const loc = locationRef.current
      const kind = sessionKind(loc.pathname, loc.state)
      if (kind && page === kind) return
      if (isKindPage(page)) {
        const kept = parksRef.current[page]
        if (kept) {
          navigateRef.current(kept.pathname, { state: kept.state })
          return
        }
      }
      navigateRef.current(primaryPath(page))
    },
    openDiscover(kind, sourceId) {
      const previous = parksRef.current[kind]
      delete parksRef.current[kind]
      setPendingDiscoverId(sourceId)
      navigateRef.current(primaryPath(kind))
      if (previous) dropIdsLater(dropRef.current, workCacheIds(previous.state.work))
    },
    clearPendingDiscover() {
      setPendingDiscoverId(null)
    }
  }), [settings, dataDir, pendingDiscoverId, nowPlaying])

  const primary = catalogState || readState ? null : primaryFromPath(location.pathname)
  const railCurrent = primary ?? catalogState?.work.kind ?? readState?.work.kind ?? null
  const immerse = Boolean(readState)
  const heading = catalogState
    ? catalogState.work.name
    : readState
      ? readState.chapters[readState.index]?.name || readState.work.name
      : t(TITLE_KEY[primary || 'library'])
  const canShowAi = Boolean(conversation) || Boolean(service)
  const items = navItems()
  const toolbarClass = [
    'tdm-toolbar',
    immerse ? 'tdm-toolbar--immerse' : '',
    readState ? 'tdm-toolbar--immerse-hide-title' : ''
  ].filter(Boolean).join(' ')
  const rootClass = [
    'tdm-root',
    immerse ? 'tdm-root--reader-chrome-off' : ''
  ].filter(Boolean).join(' ')

  return (
    <div className={rootClass}>
      <nav className="tdm-rail" aria-label={t('navAria')}>
        <div className="tdm-rail__brand">{t('brand')}</div>
        {items.map(item => {
          const selected = railCurrent === item.id
          return (
            <Button
              key={item.id}
              type="button"
              variant="ghost"
              className="tdm-rail__item"
              aria-label={t(item.labelKey)}
              aria-pressed={selected}
              aria-current={selected ? 'page' : undefined}
              onClick={() => shell.go(item.id)}
            >
              <item.Icon size={18} />
              <span className="tdm-rail__item-label">{t(item.labelKey)}</span>
            </Button>
          )
        })}
      </nav>
      <div className={nowPlaying ? 'tdm-shell tdm-shell--music' : 'tdm-shell'}>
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
              <AppRoutes shell={shell} />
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
        <MusicBar shell={shell} />
      </div>
    </div>
  )
}

function PanelHost(props: PanelProps & { t: Translate }) {
  return (
    <LocaleProvider t={props.t}>
      <AliveScope>
        <MemoryRouter initialEntries={['/library']}>
          <BusinessPanel {...props} />
        </MemoryRouter>
      </AliveScope>
    </LocaleProvider>
  )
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

  ctx.effect(() => { ctx.locale.register(NS, { zh, en }) }, 'taichi-dsh-media: dictionaries')
  const t = ctx.locale.bind(NS)

  ctx.effect(() => ctx.desktopWorkbenches.register({
    title: t('brand'),
    description: t('brandDescription'),
    customFrame: true,
    headerLayout: 'compact'
  }, props => <PanelHost {...props} t={t} />), 'taichi-dsh-media: workbench')
}
