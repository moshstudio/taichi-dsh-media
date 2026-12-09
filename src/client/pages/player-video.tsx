import React from 'react'
import { useUnactivate } from 'react-activation'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import { ArtVideo } from '../player/art-video.tsx'
import { readMediaProgress, writeMediaProgress } from '../session-cache.ts'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { Fault, StateView } from '../ui.tsx'
import { ReaderChrome, type ReaderPanel } from '../reader/chrome.tsx'
import { useNarrowReader } from '../reader/use-narrow.ts'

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
  return (
    <MediaPlayer
      shell={shell}
      work={work}
      chapters={chapters}
      index={index}
      from={from}
      prevLabel={t('videoPrev')}
      nextLabel={t('videoNext')}
    />
  )
}

export function MediaPlayer({
  shell,
  work,
  chapters,
  index,
  from,
  prevLabel,
  nextLabel
}: {
  shell: Shell
  work: Work
  chapters: Chapter[]
  index: number
  from: PrimaryView
  prevLabel: string
  nextLabel: string
}) {
  const { t } = useLocale()
  const narrow = useNarrowReader()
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
  const chapterTitle = chapter?.name || work.name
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
    setPanel(null)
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
  }, [work, chapter, persistProgress])

  const src = items?.[line] || ''
  React.useEffect(() => {
    setPlaybackError(null)
  }, [src])

  useUnactivate(() => {
    persistProgress()
    setPanel(null)
  })

  React.useEffect(() => () => { persistProgress() }, [persistProgress])

  const openIndex = React.useCallback((nextIndex: number) => {
    const next = chapters[nextIndex]
    if (!next) return
    persistProgress()
    setPanel(null)
    shell.openChapter({ ...work, progressUrl: next.url, progressName: next.name }, chapters, nextIndex, from)
  }, [chapters, shell, work, from, persistProgress])

  const shift = React.useCallback((delta: number) => {
    openIndex(index + delta)
  }, [openIndex, index])

  const jumpTo = React.useCallback((next: number) => {
    if (next === index) {
      setPanel(null)
      return
    }
    openIndex(next)
  }, [openIndex, index])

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
  const lang = t('mediaLines') === 'Streams' ? 'en' : 'zh-cn'

  return (
    <article
      className="tdm-or-shell"
      data-narrow={narrow ? 'true' : 'false'}
      data-chrome="true"
      data-panel={panel || ''}
    >
      <ReaderChrome
        title={chapterTitle}
        chapters={chapters}
        index={index}
        kind="video"
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        tocLabel={t('catalogToc')}
        arrowKeys={false}
        panel={panel}
        onBack={() => shell.back()}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
        onToggleToc={() => togglePanel('toc')}
        onClosePanel={() => setPanel(null)}
        onJump={jumpTo}
      />
      <div className="tdm-or-page tdm-or-page--theater">
        {error ? (
          <div className="tdm-theater-status tdm-theater-status--center">
            <Fault>{error}</Fault>
          </div>
        ) : null}
        {items === null && !error ? (
          <div className="tdm-theater-status tdm-theater-status--center">
            <StateView tone="loading" label={t('mediaLoading')} />
          </div>
        ) : null}
        {items && items.length === 0 ? (
          <div className="tdm-theater-status tdm-theater-status--center">
            <StateView tone="empty" label={t('mediaEmpty')} />
          </div>
        ) : null}
        {src ? (
          <>
            <ArtVideo
              key={chapterUrl}
              url={src}
              playbackRate={shell.settings.playbackRate}
              initialTime={startAt}
              lines={lineOptions}
              line={line}
              linesLabel={t('mediaLines')}
              lang={lang}
              onTime={time => { timeRef.current = time }}
              onPause={persistProgress}
              onRate={rate => {
                if (Math.abs(rate - shell.settings.playbackRate) < 0.01) return
                void shell.updateSettings({ playbackRate: rate })
              }}
              onLine={selectLine}
              onError={message => setPlaybackError(message || t('mediaPlaybackFailed'))}
            />
            {playbackError ? (
              <div className="tdm-theater-status">
                <Fault>{playbackError}</Fault>
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </article>
  )
}
