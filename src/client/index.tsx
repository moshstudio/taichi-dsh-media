import React from 'react'
import { createPortal } from 'react-dom'
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives'
import { AliveScope, useAliveController } from 'react-activation'
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom'
import { HOST_SELECTOR, seatSidebar, type SidebarController } from './seat-sidebar.ts'
import { api } from './api.ts'
import { LocaleProvider, useLocale } from './locale-context.tsx'
import { en } from './locale/en.ts'
import { zh } from './locale/zh.ts'
import { ensureStyles } from './styles.ts'
import { clearSessionCache } from './session-cache.ts'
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
let catalogResumeSerial = 0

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

const PANEL_ID = 'taichi-dsh-media'

type Translate = (key: string, vars?: Record<string, string | number>) => string

type HostLayout = {
  selectPanel?: (id: string | null) => void
  panelInfo?: {
    subscribe: (listener: () => void) => () => void
    getSnapshot: () => { activePanelId?: string | null }
  }
}

type PluginContext = {
  effect: (factory: () => (() => void) | void, label?: string) => void
  get?: (name: string) => HostLayout | undefined
  locale: {
    register: (namespace: string, dicts: { zh: Record<string, string>, en: Record<string, string> }) => () => void
    bind: (namespace: string) => Translate
  }
  slots: {
    inject: (name: string, factory: () => unknown) => void
    register: (
      options: {
        name: string
        id?: string
        key?: string
        order?: number
        locale?: string
        inject: () => Record<string, unknown>
      },
      component: (props: Record<string, unknown>) => React.ReactNode
    ) => () => void
  }
}

type MediaController = SidebarController & {
  open: () => void
  close: () => void
  layout: () => HostLayout | undefined
}

function missingPrimitives(mod: Record<string, unknown>): string[] {
  return REQUIRED_PRIMITIVES.filter(name => mod[name] === undefined)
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

function MediaShell({ sidebarHost }: { sidebarHost: Element | null }) {
  const { t } = useLocale()
  const navigate = useNavigate()
  const location = useLocation()
  const { dropById } = useAliveController()
  const [settings, setSettings] = React.useState<MediaSettings>(DEFAULT_SETTINGS)
  const [dataDir, setDataDir] = React.useState('')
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
      const state: CatalogRouteState = {
        work,
        from,
        resume,
        resumeToken: resume ? ++catalogResumeSerial : 0
      }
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
  const videoTheater = readState?.work.kind === 'video'
  const musicVisible = Boolean(nowPlaying) && !videoTheater
  const heading = catalogState
    ? catalogState.work.name
    : readState
      ? readState.chapters[readState.index]?.name || readState.work.name
      : t(TITLE_KEY[primary || 'library'])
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
    <>
      {sidebarHost ? createPortal(
        <MediaNav railCurrent={railCurrent} onGo={id => shell.go(id)} />,
        sidebarHost
      ) : null}
      <div className={rootClass} data-taichi-dsh-media="">
        <div className={musicVisible ? 'tdm-shell tdm-shell--music' : 'tdm-shell'}>
          <header className={toolbarClass}>
            {primary === null ? (
              <IconButton
                variant="outline"
                label={t('back')}
                icon={<primitives.IconChevronLeftOutlineRegular size={14} />}
                onClick={() => shell.back()}
              />
            ) : null}
            <h1 className="tdm-toolbar__title">{heading}</h1>
          </header>
          <div className="tdm-main">
            <div className="tdm-stage">
              <div className="tdm-body">
                <AppRoutes shell={shell} />
              </div>
            </div>
          </div>
          <MusicBar shell={shell} suppressed={videoTheater} routeKey={location.key} />
        </div>
      </div>
    </>
  )
}

function MediaNav({
  railCurrent,
  onGo
}: {
  railCurrent: PrimaryView | MediaKind | null
  onGo: (id: PrimaryView) => void
}) {
  const { t } = useLocale()
  return (
    <nav data-tdm-nav="" aria-label={t('navAria')}>
      {navItems().map(item => {
        const selected = railCurrent === item.id
        return (
          <button
            key={item.id}
            type="button"
            aria-label={t(item.labelKey)}
            aria-current={selected ? 'page' : undefined}
            onClick={() => onGo(item.id)}
          >
            <item.Icon size={16} />
            <span>{t(item.labelKey)}</span>
          </button>
        )
      })}
    </nav>
  )
}

function subscribePanel(controller: MediaController) {
  return (listener: () => void) => controller.layout()?.panelInfo?.subscribe?.(listener) ?? (() => {})
}

function panelSnapshot(controller: MediaController) {
  return () => controller.layout()?.panelInfo?.getSnapshot?.().activePanelId ?? null
}

function Page({ controller, t }: { controller: MediaController, t: Translate }) {
  const openLocal = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().open)
  const panel = React.useSyncExternalStore(subscribePanel(controller), panelSnapshot(controller))
  const open = openLocal || panel === PANEL_ID
  const [sidebarHost, setSidebarHost] = React.useState<Element | null>(null)

  React.useLayoutEffect(() => { ensureStyles() }, [])
  React.useEffect(() => {
    const syncHost = () => setSidebarHost(document.querySelector(HOST_SELECTOR))
    syncHost()
    const observer = new MutationObserver(syncHost)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  if (!open) return null

  return (
    <LocaleProvider t={t}>
      <AliveScope>
        <MemoryRouter initialEntries={['/library']}>
          <MediaShell sidebarHost={sidebarHost} />
        </MemoryRouter>
      </AliveScope>
    </LocaleProvider>
  )
}

function ActivityButton({
  controller,
  t,
  bindTip
}: {
  controller: MediaController
  t: Translate
  bindTip?: (props: Record<string, unknown>) => Record<string, unknown>
}) {
  const selected = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().open)
  const openPage = () => {
    document.dispatchEvent(new Event('dsh-activity-home'))
    document.dispatchEvent(new CustomEvent('dsh-activity-sidebar', { detail: { mode: 'expanded' } }))
    controller.layout()?.selectPanel?.(PANEL_ID)
    controller.open()
  }
  const props: Record<string, unknown> = {
    type: 'button',
    'data-dsh-activity': '',
    'aria-label': t('brand'),
    'aria-current': selected ? 'page' : undefined,
    'data-selected': selected ? 'true' : 'false',
    onClick: openPage
  }
  const buttonProps = (typeof bindTip === 'function' ? bindTip(props) : props) as React.ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button {...buttonProps}>
      <span data-dsh-activity-glyph="" key={selected ? 'on' : 'off'}>
        <ActivityGlyph selected={selected} />
      </span>
    </button>
  )
}

function ActivityGlyph({ selected }: { selected: boolean }) {
  return (
    <span
      className={selected ? 'tdm-activity-glyph tdm-activity-glyph--on' : 'tdm-activity-glyph'}
      aria-hidden
    >
      阅
    </span>
  )
}

export const inject = ['slots', 'locale']

export function apply(ctx: PluginContext) {
  const gaps = missingPrimitives(primitives as unknown as Record<string, unknown>)
  if (gaps.length > 0) {
    console.error(`[taichi-dsh-media] missing primitives: ${gaps.join(', ')}`)
    return
  }

  const state = { open: false }
  let cached = { open: state.open }
  const listeners = new Set<() => void>()
  const publish = () => {
    cached = { open: state.open }
    for (const listener of listeners) listener()
  }
  const controller: MediaController = {
    open: () => { state.open = true; publish() },
    close: () => { state.open = false; publish() },
    layout: () => ctx.get?.('layout'),
    subscribe: listener => { listeners.add(listener); return () => listeners.delete(listener) },
    getSnapshot: () => cached
  }
  const t = ctx.locale.bind(NS)

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'taichi-dsh-media: dictionaries')
  ctx.effect(() => ensureStyles(), 'taichi-dsh-media: styles')
  ctx.effect(() => () => {
    clearSessionCache()
    catalogResumeSerial = 0
  }, 'taichi-dsh-media: session')
  ctx.effect(() => {
    const home = () => {
      controller.close()
      ctx.get?.('layout')?.selectPanel?.(null)
    }
    document.addEventListener('dsh-activity-home', home)
    return () => document.removeEventListener('dsh-activity-home', home)
  }, 'taichi-dsh-media: home')

  ctx.slots.inject('shell.activity.main', () => ctx.slots.register({
    name: 'shell.activity.main',
    id: PANEL_ID,
    order: 40,
    locale: NS,
    inject: () => ({ controller, t })
  }, props => (
    <ActivityButton
      controller={props.controller as MediaController}
      t={props.t as Translate}
      bindTip={props.bindTip as ((value: Record<string, unknown>) => Record<string, unknown>) | undefined}
    />
  )))

  ctx.effect(() => seatSidebar(controller), 'taichi-dsh-media: sidebar')

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
    locale: NS,
    inject: () => ({ controller, t })
  }, props => (
    <Page controller={props.controller as MediaController} t={props.t as Translate} />
  )))
}
