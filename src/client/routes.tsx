import React from 'react'
import { KeepAlive } from 'react-activation'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CatalogPage } from './pages/catalog.tsx'
import { DiscoverPage } from './pages/discover.tsx'
import { LibraryPage } from './pages/library.tsx'
import { NovelReader } from './pages/reader-novel.tsx'
import { MangaReader } from './pages/reader-manga.tsx'
import { RulesPage } from './pages/rules.tsx'
import { SearchPage } from './pages/search.tsx'
import { SettingsPage } from './pages/settings.tsx'
import { VideoPlayer } from './pages/player-video.tsx'
import type { PlaybackSession, PrimaryView, Shell, Work } from './types.ts'

export type CatalogRouteState = {
  work: Work
  from: PrimaryView
  resume: boolean
  /** Changes on each resume request so a cached catalog can continue again. */
  resumeToken?: number
}

export type ReadRouteState = PlaybackSession

export function primaryPath(page: PrimaryView): string {
  return `/${page}`
}

export function catalogCacheId(work: Work): string {
  return `catalog:${work.sourceId}:${work.url}`
}

export function readerCacheId(work: Work): string {
  return `reader:${work.sourceId}:${work.url}`
}

export function isCatalogState(value: unknown): value is CatalogRouteState {
  if (!value || typeof value !== 'object') return false
  const state = value as CatalogRouteState
  return Boolean(state.work && state.work.sourceId && state.work.url && state.from)
}

export function isReadState(value: unknown): value is ReadRouteState {
  if (!value || typeof value !== 'object') return false
  const state = value as ReadRouteState
  return Boolean(state.work && state.work.sourceId && state.work.url && Array.isArray(state.chapters) && state.from)
}

export function sameWork(left: Work, right: Work): boolean {
  return left.sourceId === right.sourceId && left.url === right.url
}

function CachedPage({
  cacheKey,
  immerse = false,
  children
}: {
  cacheKey: string
  immerse?: boolean
  children: React.ReactNode
}) {
  const slot = immerse ? 'tdm-page-slot tdm-page-slot--immerse' : 'tdm-page-slot'
  return (
    <KeepAlive
      cacheKey={cacheKey}
      name={cacheKey}
      saveScrollPosition
      wrapperProps={{ className: 'tdm-keepalive' }}
    >
      <div className={slot}>{children}</div>
    </KeepAlive>
  )
}

function CatalogRoute({ shell }: { shell: Shell }) {
  const location = useLocation()
  if (!isCatalogState(location.state)) return <Navigate to="/library" replace />
  const state = location.state
  return (
    <CachedPage cacheKey={catalogCacheId(state.work)}>
      <CatalogPage
        shell={shell}
        work={state.work}
        from={state.from}
        resume={state.resume}
        resumeToken={state.resumeToken ?? 0}
      />
    </CachedPage>
  )
}

function ReadRoute({ shell }: { shell: Shell }) {
  const location = useLocation()
  if (!isReadState(location.state)) return <Navigate to="/library" replace />
  const state = location.state
  if (state.work.kind === 'audio') {
    return (
      <Navigate
        to="/catalog"
        replace
        state={{ work: state.work, from: state.from, resume: false }}
      />
    )
  }
  const reader = state.work.kind === 'manga' ? (
    <MangaReader shell={shell} work={state.work} chapters={state.chapters} index={state.index} from={state.from} />
  ) : state.work.kind === 'video' ? (
    <VideoPlayer shell={shell} work={state.work} chapters={state.chapters} index={state.index} from={state.from} />
  ) : (
    <NovelReader shell={shell} work={state.work} chapters={state.chapters} index={state.index} from={state.from} />
  )
  return (
    <CachedPage cacheKey={readerCacheId(state.work)} immerse>
      {reader}
    </CachedPage>
  )
}

export function AppRoutes({ shell }: { shell: Shell }) {
  return (
    <Routes>
      <Route path="/library" element={<CachedPage cacheKey="library"><LibraryPage shell={shell} from="library" /></CachedPage>} />
      <Route path="/search" element={<CachedPage cacheKey="search"><SearchPage shell={shell} from="search" /></CachedPage>} />
      <Route path="/novel" element={<CachedPage cacheKey="novel"><DiscoverPage kind="novel" shell={shell} from="novel" /></CachedPage>} />
      <Route path="/manga" element={<CachedPage cacheKey="manga"><DiscoverPage kind="manga" shell={shell} from="manga" /></CachedPage>} />
      <Route path="/video" element={<CachedPage cacheKey="video"><DiscoverPage kind="video" shell={shell} from="video" /></CachedPage>} />
      <Route path="/audio" element={<CachedPage cacheKey="audio"><DiscoverPage kind="audio" shell={shell} from="audio" /></CachedPage>} />
      <Route path="/rules" element={<CachedPage cacheKey="rules"><RulesPage shell={shell} /></CachedPage>} />
      <Route path="/settings" element={<CachedPage cacheKey="settings"><SettingsPage shell={shell} /></CachedPage>} />
      <Route path="/catalog" element={<CatalogRoute shell={shell} />} />
      <Route path="/read" element={<ReadRoute shell={shell} />} />
      <Route path="*" element={<Navigate to="/library" replace />} />
    </Routes>
  )
}
