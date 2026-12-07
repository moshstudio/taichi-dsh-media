import React from 'react'
import { Button, Input } from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, MediaKind, PrimaryView, Shell, Work } from '../types.ts'
import { KIND_KEY } from '../types.ts'
import { Cover, FadeIn, Fault, FavoriteButton, FixedTabs, ResumeMark, SkeletonList, Spinner, StateView } from '../ui.tsx'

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

export function CatalogPage({
  shell,
  work,
  from,
  resume
}: {
  shell: Shell
  work: Work
  from: PrimaryView
  resume: boolean
}) {
  const { t } = useLocale()
  const [chapters, setChapters] = React.useState<Chapter[] | null>(null)
  const [page, setPage] = React.useState(1)
  const [hasMore, setHasMore] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [favorite, setFavorite] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [loadingMore, setLoadingMore] = React.useState(false)
  const [order, setOrder] = React.useState<'asc' | 'desc'>('asc')
  const [query, setQuery] = React.useState('')
  const [synopsisOpen, setSynopsisOpen] = React.useState(false)
  const [synopsisOverflow, setSynopsisOverflow] = React.useState(false)
  const resumed = React.useRef(false)
  const progressRef = React.useRef<HTMLButtonElement>(null)
  const synopsisRef = React.useRef<HTMLParagraphElement>(null)
  const [jumpToken, setJumpToken] = React.useState(0)

  React.useEffect(() => {
    api('/library', {
      method: 'POST',
      body: JSON.stringify({ action: 'visit', entry: work })
    }).catch(() => {})
  }, [work])

  React.useEffect(() => {
    let cancelled = false
    api<{ favorites: Work[] }>('/library')
      .then(body => {
        if (!cancelled) {
          setFavorite((body.favorites || []).some(item => item.sourceId === work.sourceId && item.url === work.url))
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [work.sourceId, work.url])

  React.useEffect(() => {
    let cancelled = false
    setError(null)
    if (page === 1) setChapters(null)
    else setLoadingMore(true)
    api<{ chapters: Chapter[], hasMore?: boolean }>('/chapters', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: work.url, page })
    }).then(body => {
      if (cancelled) return
      const next = body.chapters || []
      setChapters(current => page === 1 ? next : dedupeChapters([...(current || []), ...next]))
      setHasMore(Boolean(body.hasMore))
    }).catch(err => {
      if (!cancelled) {
        if (page === 1) setChapters([])
        setHasMore(false)
        setError(err instanceof Error ? err.message : String(err))
      }
    }).finally(() => {
      if (!cancelled) setLoadingMore(false)
    })
    return () => { cancelled = true }
  }, [work.sourceId, work.url, page])

  React.useEffect(() => {
    if (!resume || resumed.current || !chapters || chapters.length === 0) return
    const index = chapters.findIndex(chapter => chapter.url === work.progressUrl)
    if (index < 0) return
    resumed.current = true
    shell.openChapter(work, chapters, index, from)
  }, [resume, chapters, work, from, shell])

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

  async function toggleFavorite() {
    setBusy(true)
    setError(null)
    const next = !favorite
    setFavorite(next)
    try {
      if (!next) {
        await api('/library', {
          method: 'POST',
          body: JSON.stringify({ action: 'unfavorite', sourceId: work.sourceId, url: work.url })
        })
      } else {
        await api('/library', {
          method: 'POST',
          body: JSON.stringify({ action: 'favorite', entry: work })
        })
      }
    } catch (err) {
      setFavorite(!next)
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  function openAt(index: number) {
    if (!chapters || !chapters[index]) return
    const chapter = chapters[index]
    shell.openChapter({ ...work, progressUrl: chapter.url, progressName: chapter.name }, chapters, index, from)
  }

  const progressIndex = chapters?.findIndex(chapter => chapter.url === work.progressUrl) ?? -1
  const progressChapter = progressIndex >= 0 ? chapters?.[progressIndex] : undefined
  const cover = work.kind === 'video'
    ? { width: 200, height: 112 }
    : work.kind === 'audio'
      ? { width: 140, height: 140 }
      : { width: 120, height: 168 }
  const showThumb = work.kind === 'video' || work.kind === 'manga'
  const needle = query.trim().toLowerCase()
  const listed = React.useMemo(() => {
    if (!chapters) return []
    const rows = chapters
      .map((chapter, index) => ({ chapter, index }))
      .filter(item => {
        if (!needle) return true
        return item.chapter.name.toLowerCase().includes(needle)
          || item.chapter.time.toLowerCase().includes(needle)
      })
    return order === 'asc' ? rows : [...rows].reverse()
  }, [chapters, needle, order])

  const actionLabel = progressChapter ? t(CONTINUE_KEY[work.kind]) : t(START_KEY[work.kind])
  const isNovel = work.kind === 'novel'
  const latestChapter = chapters && chapters.length > 0 ? chapters[chapters.length - 1] : undefined
  const loadedLabel = chapters
    ? t(hasMore ? 'catalogLoadedMore' : 'catalogLoadedCount', { count: chapters.length })
    : ''
  const actions = (
    <div className="tdm-catalog-actions">
      <Button
        variant="primary"
        disabled={!chapters || chapters.length === 0}
        onClick={() => openAt(progressChapter ? progressIndex : 0)}
      >
        {actionLabel}
      </Button>
      <FavoriteButton
        active={favorite}
        busy={busy}
        label={favorite ? t('catalogFavorited') : t('catalogFavorite')}
        onClick={() => void toggleFavorite()}
      />
    </div>
  )

  return (
    <section className="tdm-page">
      {isNovel ? (
        <section className="tdm-book-info">
          <div className="tdm-book-info__cover">
            {work.cover ? (
              <div className="tdm-book-info__wash" style={{ backgroundImage: `url("${work.cover}")` }} aria-hidden="true" />
            ) : null}
            <Cover src={work.cover} title={work.name} width={cover.width} height={cover.height} />
          </div>
          <div className="tdm-book-info__body">
            <h2 className="tdm-book-info__name">{work.name}</h2>
            <p>{t('bookAuthor')}：{work.author || t('bookAuthorUnknown')}</p>
            <p>{t('bookSource')}：{work.sourceName}</p>
            {latestChapter ? <p>{t('bookLatest')}：{latestChapter.name}</p> : null}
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
            {progressChapter ? <p className="tdm-muted">{progressChapter.name}</p> : null}
            {actions}
          </div>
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

      {error ? <Fault>{error}</Fault> : null}

      {chapters === null ? (
        <SkeletonList rows={6} />
      ) : chapters.length === 0 ? (
        <StateView tone="empty" label={t('catalogEmpty')} />
      ) : (
        <FadeIn>
          <div className="tdm-catalog-toc">
            <div className="tdm-catalog-toc__head">
              <h2 className="tdm-section-title">{t('catalogToc')}</h2>
              <p className="tdm-catalog-toc__count">{loadedLabel}</p>
            </div>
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
                aria-label={t('catalogFilter')}
                placeholder={t('catalogFilterPlaceholder')}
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
                  setJumpToken(token => token + 1)
                }}
              >
                {t('catalogJumpProgress')}
              </Button>
            </div>
            {listed.length === 0 ? (
              <StateView tone="empty" label={t('catalogFilterEmpty')} />
            ) : (
              <ol className={['tdm-chapter-list', isNovel ? 'tdm-chapter-list--novel' : ''].filter(Boolean).join(' ')}>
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
                            <span className="tdm-dimmed">{index + 1}</span>
                            <span>{chapter.name}</span>
                          </span>
                          {chapter.time ? <span className="tdm-chapter__time">{chapter.time}</span> : null}
                        </span>
                        {current ? <ResumeMark label={t('catalogResumeMarker')} /> : null}
                      </button>
                    </li>
                  )
                })}
              </ol>
            )}
          </div>
        </FadeIn>
      )}

      {resume && work.progressUrl && chapters && progressIndex < 0 ? (
        <StateView tone="loading" label={t('catalogResumeLater')} layout="inline" />
      ) : null}

      {hasMore ? (
        <Button
          variant="outline"
          disabled={loadingMore}
          aria-busy={loadingMore || undefined}
          icon={loadingMore ? <Spinner size={14} /> : undefined}
          onClick={() => setPage(current => current + 1)}
        >
          {t('catalogLoadMore')}
        </Button>
      ) : null}

      {isNovel ? null : (
        <div className="tdm-catalog-sticky">
          {progressChapter ? (
            <p className="tdm-catalog-sticky__progress">{progressChapter.name}</p>
          ) : null}
          {actions}
        </div>
      )}
    </section>
  )
}

function dedupeChapters(chapters: Chapter[]) {
  const seen = new Set<string>()
  return chapters.filter(chapter => {
    if (seen.has(chapter.url)) return false
    seen.add(chapter.url)
    return true
  })
}
