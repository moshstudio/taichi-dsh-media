import React from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { useUnactivate } from 'react-activation'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import { ArtVideo } from '../player/art-video.tsx'
import { readMediaProgress, writeMediaProgress } from '../session-cache.ts'
import { distinctRoads, roadSlice } from '../chapters.ts'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { useWorkFavorite } from '../use-favorite.ts'
import { FavoriteButton, IconButton, ScrollTabs, StateView } from '../ui.tsx'
import { ReaderChrome, type ReaderPanel } from '../reader/chrome.tsx'
import { TocPanel } from '../reader/panels.tsx'
import { useNarrowReader } from '../reader/use-narrow.ts'

function EpisodesIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 6a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zm0 6a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zm0 6a1 1 0 0 1 1-1h10a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1z"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 3l8 8M11 3L3 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function VideoPlayer({
  shell,
  work,
  chapters,
  index,
  from
}: {
  shell: Shell
  work: Work
  chapters: Chapter[]
  index: number
  from: PrimaryView
}) {
  const { t } = useLocale()
  const narrow = useNarrowReader()
  const { favorite, error: favoriteError, toggleFavorite } = useWorkFavorite(work)
  const chapter = chapters[index]
  const chapterUrl = chapter?.url || ''
  const lineRef = React.useRef(0)
  const timeRef = React.useRef(0)
  const [items, setItems] = React.useState<string[] | null>(null)
  const [line, setLine] = React.useState(0)
  const [startAt, setStartAt] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)
  const [playbackError, setPlaybackError] = React.useState<string | null>(null)
  const [panel, setPanel] = React.useState<ReaderPanel>(null)
  const [reloadToken, setReloadToken] = React.useState(0)
  const [playbackNonce, setPlaybackNonce] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const [chromeIdle, setChromeIdle] = React.useState(false)
  const [roadPick, setRoadPick] = React.useState('')
  const idleTimerRef = React.useRef(0)
  const chapterTitle = chapter?.name || work.name
  const workSubtitle = chapter?.name && chapter.name !== work.name ? work.name : undefined
  const tocOpen = panel === 'toc'
  lineRef.current = line

  const persistProgress = React.useCallback(() => {
    if (!chapterUrl) return
    writeMediaProgress(work.sourceId, work.url, chapterUrl, {
      line: lineRef.current,
      currentTime: timeRef.current
    })
  }, [work.sourceId, work.url, chapterUrl])

  React.useEffect(() => {
    if (!chapter) return
    let cancelled = false
    const saved = readMediaProgress(work.sourceId, work.url, chapter.url)
    const savedLine = saved?.line || 0
    const savedTime = saved?.currentTime || 0
    setItems(null)
    setLine(savedLine)
    lineRef.current = savedLine
    timeRef.current = savedTime
    setStartAt(savedTime)
    setError(null)
    setPlaybackError(null)
    api<{ items: string[] }>('/content', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then(body => {
      if (cancelled) return
      const nextItems = body.items || []
      setItems(nextItems)
      if (savedLine >= nextItems.length) {
        lineRef.current = 0
        timeRef.current = 0
        setLine(0)
        setStartAt(0)
      }
    }).catch(err => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err))
    })
    api('/library', {
      method: 'POST',
      body: JSON.stringify({
        action: 'open',
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {})
    return () => {
      cancelled = true
      persistProgress()
    }
  }, [work, chapter, persistProgress, reloadToken])

  const src = items?.[line] || ''
  React.useEffect(() => {
    setPlaybackError(null)
  }, [src])

  useUnactivate(() => {
    persistProgress()
    setPanel(null)
    setPlaying(false)
    setChromeIdle(false)
  })

  React.useEffect(() => () => { persistProgress() }, [persistProgress])

  const bumpChrome = React.useCallback(() => {
    setChromeIdle(false)
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
    idleTimerRef.current = window.setTimeout(() => {
      setChromeIdle(true)
    }, 2600)
  }, [])

  React.useEffect(() => {
    bumpChrome()
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current)
    }
  }, [bumpChrome, chapterUrl, src])

  React.useEffect(() => {
    if (playing) bumpChrome()
    else setChromeIdle(false)
  }, [playing, bumpChrome])

  const chromeLocked = tocOpen || Boolean(error) || Boolean(playbackError) || !src || !playing
  const chromeVisible = chromeLocked || !chromeIdle

  const openIndex = React.useCallback((nextIndex: number) => {
    const next = chapters[nextIndex]
    if (!next) return
    persistProgress()
    shell.openChapter({ ...work, progressUrl: next.url, progressName: next.name }, chapters, nextIndex, from)
  }, [chapters, shell, work, from, persistProgress])

  const roads = React.useMemo(() => distinctRoads(chapters), [chapters])
  const multiRoad = roads.length > 1
  const playingRoad = multiRoad
    ? (roads.includes(chapter?.road || '') ? (chapter?.road || roads[0]) : roads[0])
    : ''
  const viewRoad = multiRoad
    ? (roads.includes(roadPick) ? roadPick : playingRoad)
    : ''
  React.useEffect(() => {
    setRoadPick('')
  }, [work.sourceId, work.url])
  const playSlice = React.useMemo(
    () => (multiRoad
      ? roadSlice(chapters, playingRoad)
      : chapters.map((item, itemIndex) => ({ chapter: item, index: itemIndex }))),
    [chapters, multiRoad, playingRoad]
  )
  const viewSlice = React.useMemo(
    () => (multiRoad ? roadSlice(chapters, viewRoad) : playSlice),
    [chapters, multiRoad, viewRoad, playSlice]
  )
  const playLocal = playSlice.findIndex(item => item.index === index)
  const viewLocal = viewSlice.findIndex(item => item.index === index)
  const playChapters = playSlice.map(item => item.chapter)
  const viewChapters = viewSlice.map(item => item.chapter)
  const jumpView = React.useCallback((local: number) => {
    const next = viewSlice[local]
    if (!next) return
    if (next.index === index) {
      setPanel(null)
      return
    }
    openIndex(next.index)
  }, [viewSlice, index, openIndex])

  const selectLine = React.useCallback((next: number) => {
    if (next === lineRef.current) return
    persistProgress()
    timeRef.current = 0
    setStartAt(0)
    setLine(next)
  }, [persistProgress])

  const lineOptions = React.useMemo(
    () => (items || []).map((_, itemIndex) => ({
      value: String(itemIndex),
      label: t('mediaLine', { index: itemIndex + 1 })
    })),
    [items, t]
  )
  const togglePanel = React.useCallback((name: Exclude<ReaderPanel, null>) => {
    setPanel(current => current === name ? null : name)
  }, [])
  const toggleToc = React.useCallback(() => {
    togglePanel('toc')
  }, [togglePanel])
  const retryContent = React.useCallback(() => {
    setError(null)
    setPlaybackError(null)
    setReloadToken(token => token + 1)
  }, [])
  const retryPlayback = React.useCallback(() => {
    setPlaybackError(null)
    setPlaybackNonce(nonce => nonce + 1)
  }, [])
  const artLang = t('artplayerLang') === 'en' ? 'en' : 'zh-cn'
  const tocLabel = t('videoEpisodes')
  const tocRef = React.useRef<HTMLElement>(null)
  const shellRef = React.useRef<HTMLElement>(null)

  React.useLayoutEffect(() => {
    const shell = shellRef.current
    if (!shell) return
    const bar = shell.querySelector<HTMLElement>('.tdm-kr-bar--top')
    const button = shell.querySelector<HTMLElement>('.tdm-theater-fav .tdm-icon-btn')
    if (!bar) return
    const sync = () => {
      const style = getComputedStyle(bar)
      const padTop = Number.parseFloat(style.paddingTop) || 0
      const padBottom = Number.parseFloat(style.paddingBottom) || 0
      const borderTop = Number.parseFloat(style.borderTopWidth) || 0
      const content = bar.clientHeight - padTop - padBottom
      const buttonHeight = button?.offsetHeight || 28
      const top = borderTop + padTop + Math.max(0, (content - buttonHeight) / 2)
      shell.style.setProperty('--tdm-theater-fav-top', `${top}px`)
    }
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(bar)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    const node = tocRef.current
    if (!node) return
    if (tocOpen) node.removeAttribute('inert')
    else node.setAttribute('inert', '')
  }, [tocOpen])

  return (
    <article
      ref={shellRef}
      className="tdm-or-shell"
      data-narrow={narrow ? 'true' : 'false'}
      data-chrome={chromeVisible ? 'true' : 'false'}
      data-theater="true"
      data-panel={panel || ''}
      onPointerMove={bumpChrome}
      onPointerDown={bumpChrome}
      onFocusCapture={bumpChrome}
    >
      <ReaderChrome
        title={chapterTitle}
        subtitle={workSubtitle}
        chapters={playChapters}
        index={playLocal < 0 ? 0 : playLocal}
        kind="video"
        prevLabel={t('videoPrev')}
        nextLabel={t('videoNext')}
        tocLabel={tocLabel}
        arrowKeys={false}
        showChapterNav
        showTocTool={false}
        embedPanel={false}
        panel={panel}
        onBack={() => shell.back()}
        onPrev={() => {
          if (playLocal <= 0) return
          const next = playSlice[playLocal - 1]
          if (next) openIndex(next.index)
        }}
        onNext={() => {
          if (playLocal < 0) return
          const next = playSlice[playLocal + 1]
          if (next) openIndex(next.index)
        }}
        onToggleToc={toggleToc}
        onClosePanel={() => setPanel(null)}
        onJump={jumpView}
      />
      <div className="tdm-or-page tdm-or-page--theater" data-toc={tocOpen ? 'open' : 'closed'}>
        <div
          className="tdm-theater-stage"
          onClickCapture={event => {
            if (!tocOpen) return
            const target = event.target
            if (!(target instanceof Element)) return
            if (target.closest('.art-controls, .art-progress, .tdm-theater-status, .tdm-theater-dock')) return
            event.preventDefault()
            event.stopPropagation()
            setPanel(null)
          }}
        >
          {favoriteError ? (
            <div className="tdm-theater-status tdm-theater-status--note">
              <StateView tone="error" layout="inline" label={favoriteError} />
            </div>
          ) : null}
          {error ? (
            <div className="tdm-theater-status tdm-theater-status--center">
              <StateView
                tone="error"
                label={error}
                action={(
                  <Button variant="outline" size="sm" onClick={retryContent}>
                    {t('mediaRetry')}
                  </Button>
                )}
              />
            </div>
          ) : null}
          {!chapter && !error ? (
            <div className="tdm-theater-status tdm-theater-status--center">
              <StateView tone="empty" label={t('catalogEmptyVideo')} />
            </div>
          ) : null}
          {chapter && items === null && !error ? (
            <div className="tdm-theater-status tdm-theater-status--center">
              <StateView tone="loading" label={t('mediaLoading')} />
            </div>
          ) : null}
          {chapter && items && items.length === 0 ? (
            <div className="tdm-theater-status tdm-theater-status--center">
              <StateView
                tone="empty"
                label={t('mediaEmpty')}
                action={(
                  <Button variant="outline" size="sm" onClick={retryContent}>
                    {t('mediaRetry')}
                  </Button>
                )}
              />
            </div>
          ) : null}
          {src ? (
            <>
              <ArtVideo
                key={`${chapterUrl}:${playbackNonce}`}
                url={src}
                playbackRate={shell.settings.playbackRate}
                initialTime={startAt}
                lines={lineOptions}
                line={line}
                linesLabel={t('mediaLines')}
                lang={artLang}
                tocLabel={tocLabel}
                tocOpen={tocOpen}
                onToggleToc={toggleToc}
                onTime={time => { timeRef.current = time }}
                onPause={persistProgress}
                onPlayingChange={setPlaying}
                onRate={rate => {
                  if (Math.abs(rate - shell.settings.playbackRate) < 0.01) return
                  void shell.updateSettings({ playbackRate: rate })
                }}
                onLine={selectLine}
                onError={message => setPlaybackError(message || t('mediaPlaybackFailed'))}
              />
              {playbackError ? (
                <div className="tdm-theater-status">
                  <StateView
                    tone="error"
                    layout="inline"
                    label={playbackError}
                    action={(
                      <Button variant="outline" size="sm" onClick={retryPlayback}>
                        {t('mediaRetry')}
                      </Button>
                    )}
                  />
                </div>
              ) : null}
            </>
          ) : (
            <div className="tdm-theater-dock">
              <button
                type="button"
                className="tdm-theater-episodes"
                aria-label={tocLabel}
                title={tocLabel}
                aria-pressed={tocOpen}
                onClick={toggleToc}
              >
                <EpisodesIcon />
              </button>
            </div>
          )}
        </div>
        <aside
          ref={tocRef}
          className="tdm-theater-toc"
          aria-hidden={tocOpen ? undefined : true}
          aria-label={tocLabel}
        >
          <header className="tdm-theater-toc__head">
            <h2 className="tdm-theater-toc__title">{tocLabel}</h2>
            <IconButton
              variant="ghost"
              label={t('close')}
              icon={<CloseIcon />}
              onClick={() => setPanel(null)}
            />
          </header>
          {roads.length > 1 ? (
            <div className="tdm-road-row">
              <ScrollTabs
                id="tdm-player-roads"
                label={t('playRoads')}
                value={viewRoad}
                options={roads.map(name => ({ value: name, label: name }))}
                onChange={setRoadPick}
              />
            </div>
          ) : null}
          <TocPanel
            key={viewRoad || 'all'}
            chapters={viewChapters}
            index={viewLocal}
            kind="video"
            onJump={jumpView}
          />
        </aside>
      </div>
      <div
        className="tdm-theater-fav"
        data-on={favorite ? 'true' : 'false'}
        onPointerDown={event => { event.stopPropagation() }}
        onClick={event => { event.stopPropagation() }}
      >
        <FavoriteButton
          active={favorite}
          label={favorite ? t('catalogFavorited') : t('catalogFavorite')}
          onClick={() => void toggleFavorite(
            chapter
              ? { ...work, progressUrl: chapter.url, progressName: chapter.name }
              : work
          )}
        />
      </div>
    </article>
  )
}
