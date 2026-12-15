import React from 'react'
import { Button, Input } from '@deepseek-ai/dsh-client-ui-primitives'
import { useActivate } from 'react-activation'
import { useLocation } from 'react-router-dom'
import { api } from '../api.ts'
import { dedupeChapters, distinctRoads, roadOrdinal } from '../chapters.ts'
import { useLocale } from '../locale-context.tsx'
import { readCatalogSnapshot, writeCatalogSnapshot } from '../session-cache.ts'
import { useWorkFavorite } from '../use-favorite.ts'
import type { Chapter, MediaKind, PrimaryView, Shell, Work } from '../types.ts'
import {
  CATALOG_EMPTY_KEY,
  CATALOG_FILTER_EMPTY_KEY,
  CATALOG_FILTER_KEY,
  CATALOG_FILTER_PLACEHOLDER_KEY,
  CATALOG_LOADED_COUNT_KEY,
  CATALOG_LOADED_MORE_KEY,
  CATALOG_RESUME_LATER_KEY,
  CATALOG_RESUME_MARKER_KEY,
  KIND_KEY
} from '../types.ts'
import { Cover, FadeIn, Fault, FavoriteButton, FixedTabs, ResumeMark, ScrollTabs, SkeletonList, Spinner, StateView } from '../ui.tsx'

const CONTINUE_KEY: Record<MediaKind, string> = {
  novel: 'catalogContinueNovel',
  manga: 'catalogContinueManga',
  video: 'catalogContinueVideo',
  audio: 'catalogContinueAudio'
}

const START_KEY: Record<MediaKind, string> = {
  novel: 'catalogStartNovel',
  manga: 'catalogStartManga',
  video: 'catalogStartVideo',
  audio: 'catalogStartAudio'
}

const MAX_CHAPTER_PAGES = 50

export function CatalogPage({
  shell,
  work,
  from,
  resumeToken = 0
}: {
  shell: Shell
  work: Work
  from: PrimaryView
  resume: boolean
  resumeToken?: number
}) {
  const { t } = useLocale()
  const location = useLocation()
  const snapshot = React.useMemo(
    () => readCatalogSnapshot(work.sourceId, work.url),
    [work.sourceId, work.url]
  )
  // An empty list is not a finished catalog. A failed load is stored as [], and
  // the next visit must request it again instead of treating that as success.
  const cachedChapters = snapshot?.chapters?.length ? snapshot.chapters : null
  const restoredThrough = React.useRef(cachedChapters && snapshot ? snapshot.page : 0)
  const [chapters, setChapters] = React.useState<Chapter[] | null>(() => cachedChapters)
  const [page, setPage] = React.useState(() => cachedChapters && snapshot ? snapshot.page : 1)
  const [hasMore, setHasMore] = React.useState(() => cachedChapters && snapshot ? snapshot.hasMore : false)
  const [error, setError] = React.useState<string | null>(null)
  const { favorite, error: favoriteError, toggleFavorite } = useWorkFavorite(work)
  const [loadingMore, setLoadingMore] = React.useState(false)
  const [order, setOrder] = React.useState<'asc' | 'desc'>(() => snapshot?.order ?? 'asc')
  const [query, setQuery] = React.useState(() => snapshot?.query ?? '')
  const [synopsisOpen, setSynopsisOpen] = React.useState(() => snapshot?.synopsisOpen ?? false)
  const [synopsisOverflow, setSynopsisOverflow] = React.useState(false)
  const resumed = React.useRef(false)
  const seenResume = React.useRef(0)
  const progressRef = React.useRef<HTMLButtonElement>(null)
  const synopsisRef = React.useRef<HTMLParagraphElement>(null)
  const pageRef = React.useRef<HTMLElement>(null)
  const scrollTopRef = React.useRef(snapshot?.scrollTop ?? 0)
  const stateRef = React.useRef({
    chapters: cachedChapters,
    page: cachedChapters && snapshot ? snapshot.page : 1,
    hasMore: cachedChapters && snapshot ? snapshot.hasMore : false,
    order: (snapshot?.order ?? 'asc') as 'asc' | 'desc',
    query: snapshot?.query ?? '',
    synopsisOpen: snapshot?.synopsisOpen ?? false,
    favorite: snapshot?.favorite ?? false
  })
  const [jumpToken, setJumpToken] = React.useState(0)
  const [roadPick, setRoadPick] = React.useState('')
  const [showTop, setShowTop] = React.useState(false)
  const [scrollReady, setScrollReady] = React.useState(() => Boolean(cachedChapters))
  const loadGen = React.useRef(0)

  stateRef.current = {
    chapters,
    page,
    hasMore,
    order,
    query,
    synopsisOpen,
    favorite
  }

  const persist = React.useCallback(() => {
    const current = stateRef.current
    const storedChapters = current.chapters?.length ? current.chapters : null
    writeCatalogSnapshot(work.sourceId, work.url, {
      chapters: storedChapters,
      page: storedChapters ? current.page : 1,
      hasMore: storedChapters ? current.hasMore : false,
      order: current.order,
      query: current.query,
      synopsisOpen: current.synopsisOpen,
      scrollTop: scrollTopRef.current,
      favorite: current.favorite
    })
  }, [work.sourceId, work.url])

  React.useEffect(() => {
    api('/library', {
      method: 'POST',
      body: JSON.stringify({ action: 'visit', entry: work })
    }).catch(() => {})
  }, [work])

  const loadChapters = React.useCallback((nextPage: number) => {
    const generation = ++loadGen.current
    setError(null)
    if (nextPage === 1 && !(stateRef.current.chapters?.length)) setChapters(null)
    if (nextPage > 1) setLoadingMore(true)
    api<{ chapters: Chapter[], hasMore?: boolean }>('/chapters', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: work.url, page: nextPage })
    }).then(body => {
      if (generation !== loadGen.current) return
      const next = body.chapters || []
      setChapters(current => nextPage === 1 ? next : dedupeChapters([...(current || []), ...next]))
      setHasMore(Boolean(body.hasMore))
      restoredThrough.current = Math.max(restoredThrough.current, nextPage)
      setScrollReady(true)
    }).catch(err => {
      if (generation !== loadGen.current) return
      const kept = nextPage === 1 && (stateRef.current.chapters?.length || 0) > 0
      if (nextPage === 1 && !kept) setChapters([])
      if (!kept) setHasMore(false)
      setError(err instanceof Error ? err.message : String(err))
      setScrollReady(true)
    }).finally(() => {
      if (generation === loadGen.current) setLoadingMore(false)
    })
  }, [work.sourceId, work.url])

  const reloadCatalog = React.useCallback(() => {
    restoredThrough.current = 0
    if (stateRef.current.page !== 1) {
      setPage(1)
      return
    }
    loadChapters(1)
  }, [loadChapters])

  React.useEffect(() => {
    if (page <= restoredThrough.current) {
      setScrollReady(true)
      return
    }
    loadChapters(page)
  }, [work.sourceId, work.url, page, loadChapters])

  const sawCatalog = React.useRef(false)
  React.useEffect(() => {
    if (sawCatalog.current) return
    sawCatalog.current = true
    if (snapshot?.chapters?.length) reloadCatalog()
  }, [reloadCatalog, snapshot])

  useActivate(() => { reloadCatalog() })

  React.useEffect(() => {
    const live = readLiveResume(location, work)
    const token = live ? (live.token || resumeToken) : 0
    if (token && seenResume.current !== token) {
      seenResume.current = token
      resumed.current = false
    }
    if (!live || !token || resumed.current || !live.work.progressUrl || !chapters || chapters.length === 0) return
    const index = chapters.findIndex(chapter => chapter.url === live.work.progressUrl)
    if (index >= 0) {
      resumed.current = true
      shell.openChapter(live.work, chapters, index, live.from, { chapterPage: page, hasMore })
      return
    }
    if (hasMore && !loadingMore && !error && page < MAX_CHAPTER_PAGES && restoredThrough.current >= page) {
      setPage(current => current === page ? current + 1 : current)
    }
  }, [location, work, resumeToken, chapters, shell, page, hasMore, loadingMore, error])

  const description = work.description?.trim() || ''
  React.useLayoutEffect(() => {
    const node = synopsisRef.current
    if (!node || !description || synopsisOpen) return
    setSynopsisOverflow(node.scrollHeight > node.clientHeight + 1)
  }, [description, synopsisOpen])

  React.useEffect(() => {
    if (!jumpToken) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    progressRef.current?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
  }, [jumpToken])

  const isNovel = work.kind === 'novel'

  React.useEffect(() => {
    const pageNode = pageRef.current
    if (!pageNode) return
    const slot = pageNode.closest('.tdm-page-slot')
    const targets = [pageNode, slot instanceof HTMLElement ? slot : null].filter((node): node is HTMLElement => Boolean(node))
    const onScroll = () => {
      const top = Math.max(0, ...targets.map(node => node.scrollTop))
      scrollTopRef.current = top
      setShowTop(top > 280)
    }
    targets.forEach(node => node.addEventListener('scroll', onScroll, { passive: true }))
    onScroll()
    return () => {
      targets.forEach(node => node.removeEventListener('scroll', onScroll))
    }
  }, [work.kind, chapters])

  React.useLayoutEffect(() => {
    if (!scrollReady) return
    const target = scrollTopRef.current
    if (target <= 0) return
    const pageNode = pageRef.current
    const slot = pageNode?.closest('.tdm-page-slot')
    if (pageNode) pageNode.scrollTop = target
    if (slot instanceof HTMLElement) slot.scrollTop = target
  }, [scrollReady, chapters])

  React.useEffect(() => () => { persist() }, [persist])

  function scrollToTop() {
    const pageNode = pageRef.current
    const slot = pageNode?.closest('.tdm-page-slot')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'
    pageNode?.scrollTo({ top: 0, behavior })
    if (slot instanceof HTMLElement) slot.scrollTo({ top: 0, behavior })
    scrollTopRef.current = 0
  }

  function openAt(index: number) {
    if (!chapters || !chapters[index]) return
    resumed.current = true
    const chapter = chapters[index]
    persist()
    shell.openChapter(
      { ...work, progressUrl: chapter.url, progressName: chapter.name },
      chapters,
      index,
      from,
      { chapterPage: page, hasMore }
    )
  }

  const live = readLiveResume(location, work)
  const progressUrl = live?.work.progressUrl || work.progressUrl
  const progressIndex = chapters?.findIndex(chapter => chapter.url === progressUrl) ?? -1
  const resumeMissing = Boolean(
    live && progressUrl && chapters && chapters.length > 0 && progressIndex < 0 && !error
  )
  const resumeSeeking = resumeMissing && hasMore && page < MAX_CHAPTER_PAGES
  const progressChapter = progressIndex >= 0 ? chapters?.[progressIndex] : undefined
  const cover = work.kind === 'video'
    ? { width: 200, height: 112 }
    : work.kind === 'audio'
      ? { width: 140, height: 140 }
      : { width: 120, height: 168 }
  const showThumb = work.kind === 'video' || work.kind === 'manga'
  const roads = React.useMemo(() => distinctRoads(chapters || []), [chapters])
  const progressRoad = progressChapter?.road || ''
  const selectedRoad = roads.includes(roadPick)
    ? roadPick
    : (roads.includes(progressRoad) ? progressRoad : (roads[0] || ''))
  const multiRoad = roads.length > 1
  const needle = query.trim().toLowerCase()
  const listed = React.useMemo(() => {
    if (!chapters) return []
    const rows = chapters
      .map((chapter, index) => ({ chapter, index }))
      .filter(item => !multiRoad || item.chapter.road === selectedRoad)
      .filter(item => {
        if (!needle) return true
        return item.chapter.name.toLowerCase().includes(needle)
          || item.chapter.time.toLowerCase().includes(needle)
      })
    return order === 'asc' ? rows : [...rows].reverse()
  }, [chapters, multiRoad, selectedRoad, needle, order])

  const roadProgress = progressChapter && (!multiRoad || progressChapter.road === selectedRoad) ? progressIndex : -1
  const roadStart = chapters?.findIndex(chapter => !multiRoad || chapter.road === selectedRoad) ?? -1
  const actionLabel = resumeSeeking
    ? t('catalogResumeSeeking')
    : roadProgress >= 0 ? t(CONTINUE_KEY[work.kind]) : t(START_KEY[work.kind])
  const latestChapter = chapters && chapters.length > 0 ? chapters[chapters.length - 1] : undefined
  const loadedCount = multiRoad
    ? (chapters?.filter(chapter => chapter.road === selectedRoad).length || 0)
    : (chapters?.length || 0)
  const loadedLabel = chapters
    ? t(
      hasMore ? CATALOG_LOADED_MORE_KEY[work.kind] : CATALOG_LOADED_COUNT_KEY[work.kind],
      { count: loadedCount }
    )
    : ''
  const actions = (
    <div className="tdm-catalog-actions">
      <Button
        variant="primary"
        disabled={!chapters || chapters.length === 0 || resumeSeeking}
        onClick={() => openAt(roadProgress >= 0 ? roadProgress : roadStart)}
      >
        {actionLabel}
      </Button>
      <FavoriteButton
        active={favorite}
        label={favorite ? t('catalogFavorited') : t('catalogFavorite')}
        onClick={() => void toggleFavorite()}
      />
    </div>
  )

  return (
    <>
    <section ref={pageRef} className="tdm-page tdm-page--catalog">
      {showTop ? (
        <div className="tdm-catalog-top-wrap">
          <button
            type="button"
            className="tdm-catalog-top"
            aria-label={t('catalogBackToTop')}
            title={t('catalogBackToTop')}
            onClick={scrollToTop}
          >
            <CatalogTopIcon />
          </button>
        </div>
      ) : null}
      {isNovel ? (
        <section className="tdm-book-card">
          <div className="tdm-book-card__row">
            <Cover src={work.cover} title={work.name} width={125} height={180} />
            <div className="tdm-book-card__main">
              <h2 className="tdm-book-card__name">{work.name}</h2>
              <p className="tdm-book-card__author">{work.author || t('bookAuthorUnknown')}</p>
              <dl className="tdm-book-card__meta">
                <div>
                  <dt>{t('bookSource')}</dt>
                  <dd>{work.sourceName || '-'}</dd>
                </div>
                <div>
                  <dt>{t('bookLatest')}</dt>
                  <dd>{latestChapter?.name || '-'}</dd>
                </div>
                <div>
                  <dt>{t('bookProgress')}</dt>
                  <dd>{progressChapter?.name || '-'}</dd>
                </div>
              </dl>
            </div>
          </div>
          {description ? (
            <div className="tdm-synopsis-wrap">
              <p className="tdm-book-card__label">{t('bookSynopsis')}</p>
              <p
                ref={synopsisRef}
                className={synopsisOpen ? 'tdm-synopsis' : 'tdm-synopsis tdm-synopsis--clamp'}
              >
                {description}
              </p>
              {synopsisOverflow || synopsisOpen ? (
                <Button variant="ghost" size="sm" onClick={() => setSynopsisOpen(current => !current)}>
                  {synopsisOpen ? t('catalogCollapse') : t('catalogExpand')}
                </Button>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : (
        <div className="tdm-catalog-hero">
          <Cover src={work.cover} title={work.name} width={cover.width} height={cover.height} />
          <div className="tdm-catalog-hero__meta">
            <p className="tdm-catalog-hero__title">{work.name}</p>
            <div className="tdm-catalog-hero__facts">
              {work.author ? <p>{work.author}</p> : null}
              <p>{[work.sourceName, t(KIND_KEY[work.kind])].filter(Boolean).join(' · ')}</p>
            </div>
            {description ? (
              <div className="tdm-synopsis-wrap">
                <p
                  ref={synopsisRef}
                  className={synopsisOpen ? 'tdm-synopsis' : 'tdm-synopsis tdm-synopsis--clamp'}
                >
                  {description}
                </p>
                {synopsisOverflow || synopsisOpen ? (
                  <Button variant="ghost" size="sm" onClick={() => setSynopsisOpen(current => !current)}>
                    {synopsisOpen ? t('catalogCollapse') : t('catalogExpand')}
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      )}
      <div className="tdm-catalog-actions-slot">{actions}</div>

      {error ? <Fault>{error}</Fault> : null}
      {favoriteError ? <Fault>{favoriteError}</Fault> : null}

      {chapters === null ? (
        <SkeletonList rows={6} />
      ) : chapters.length === 0 ? (
        <StateView tone="empty" label={t(CATALOG_EMPTY_KEY[work.kind])} />
      ) : (
        <FadeIn>
          <div className="tdm-catalog-toc">
            <div className="tdm-catalog-toc__head">
              <h2 className="tdm-section-title">{t('catalogToc')}</h2>
              <p className="tdm-catalog-toc__count">{loadedLabel}</p>
            </div>
            {multiRoad ? (
              <div className="tdm-road-row">
                <ScrollTabs
                  id="tdm-catalog-roads"
                  label={t('playRoads')}
                  value={selectedRoad}
                  options={roads.map(name => ({ value: name, label: name }))}
                  onChange={setRoadPick}
                />
              </div>
            ) : null}
            <div className="tdm-toolbar-row">
              <FixedTabs
                id="tdm-catalog-order"
                label={t('catalogOrder')}
                size="sm"
                value={order}
                options={[
                  { value: 'asc', label: t('catalogOrderAsc') },
                  { value: 'desc', label: t('catalogOrderDesc') }
                ]}
                onChange={setOrder}
              />
              <Input
                className="tdm-grow"
                aria-label={t(CATALOG_FILTER_KEY[work.kind])}
                placeholder={t(CATALOG_FILTER_PLACEHOLDER_KEY[work.kind])}
                value={query}
                onChange={event => setQuery(event.target.value)}
              />
              <Button
                variant="outline"
                size="sm"
                disabled={progressIndex < 0}
                onClick={() => {
                  setQuery('')
                  setOrder('asc')
                  if (progressRoad) setRoadPick(progressRoad)
                  setJumpToken(token => token + 1)
                }}
              >
                {t('catalogJumpProgress')}
              </Button>
            </div>
            {listed.length === 0 ? (
              <StateView tone="empty" label={t(CATALOG_FILTER_EMPTY_KEY[work.kind])} />
            ) : (
              <ol className="tdm-chapter-list tdm-chapter-list--grid">
                {listed.map(({ chapter, index }) => {
                  const current = index === progressIndex
                  const thumb = showThumb && chapter.cover
                    ? { width: work.kind === 'video' ? 72 : 40, height: work.kind === 'video' ? 40 : 56 }
                    : null
                  return (
                    <li key={`${chapter.url}-${index}`}>
                      <button
                        ref={current ? progressRef : undefined}
                        type="button"
                        className="tdm-chapter"
                        aria-current={current ? 'true' : undefined}
                        onClick={() => openAt(index)}
                      >
                        {thumb ? (
                          <Cover src={chapter.cover} title={chapter.name} width={thumb.width} height={thumb.height} />
                        ) : null}
                        <span className="tdm-chapter__body">
                          <span className="tdm-chapter__title">
                            <span className="tdm-dimmed">{multiRoad ? roadOrdinal(chapters || [], index) : index + 1}</span>
                            <span>{chapter.name}</span>
                          </span>
                          {chapter.time ? <span className="tdm-chapter__time">{chapter.time}</span> : null}
                        </span>
                        {current ? <ResumeMark label={t(CATALOG_RESUME_MARKER_KEY[work.kind])} /> : null}
                      </button>
                    </li>
                  )
                })}
              </ol>
            )}
          </div>
        </FadeIn>
      )}

      {resumeSeeking ? (
        <StateView tone="loading" label={t('catalogResumeSeeking')} layout="inline" />
      ) : resumeMissing ? (
        <StateView tone="loading" label={t(CATALOG_RESUME_LATER_KEY[work.kind])} layout="inline" />
      ) : null}

      {hasMore ? (
        <Button
          variant="outline"
          disabled={loadingMore || resumeSeeking}
          aria-busy={loadingMore || undefined}
          icon={loadingMore ? <Spinner size={14} /> : undefined}
          onClick={() => setPage(current => current + 1)}
        >
          {t('catalogLoadMore')}
        </Button>
      ) : chapters && chapters.length > 0 && !loadingMore ? (
        <p className="tdm-muted tdm-list-end">{t('listNoMore')}</p>
      ) : null}
    </section>
    <div className="tdm-catalog-dock">{actions}</div>
    </>
  )
}

function readLiveResume(
  location: { pathname: string, state: unknown },
  work: Work
): { work: Work, from: PrimaryView, token: number } | null {
  if (location.pathname !== '/catalog' || !location.state || typeof location.state !== 'object') return null
  const state = location.state as {
    work?: Work
    from?: PrimaryView
    resume?: boolean
    resumeToken?: number
  }
  if (!state.resume || !state.work || !state.from) return null
  if (state.work.sourceId !== work.sourceId || state.work.url !== work.url) return null
  return { work: state.work, from: state.from, token: state.resumeToken ?? 0 }
}

function CatalogTopIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 9 7l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
