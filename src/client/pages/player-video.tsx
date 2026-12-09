import React from 'react'
import { useActivate, useUnactivate } from 'react-activation'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import { readMediaProgress, writeMediaProgress } from '../session-cache.ts'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { FadeIn, Fault, FixedTabs, ScrollTabs, StateView } from '../ui.tsx'
import { ReaderChrome, type ReaderPanel } from '../reader/chrome.tsx'
import { PlaybackRatePanel } from '../reader/panels.tsx'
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
  const media = React.useRef<HTMLVideoElement | null>(null)
  const lineRef = React.useRef(0)
  const timeRef = React.useRef(0)
  const [items, setItems] = React.useState<string[] | null>(null)
  const [line, setLine] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)
  const [panel, setPanel] = React.useState<ReaderPanel>(null)
  const aliveRef = React.useRef(true)
  const chapterTitle = chapter?.name || work.name
  lineRef.current = line

  const persistProgress = React.useCallback(() => {
    if (!chapterUrl) return
    const node = media.current
    const currentTime = node && Number.isFinite(node.currentTime) ? node.currentTime : timeRef.current
    timeRef.current = currentTime
    writeMediaProgress(work.sourceId, work.url, chapterUrl, {
      line: lineRef.current,
      currentTime
    })
  }, [work.sourceId, work.url, chapterUrl])

  React.useEffect(() => {
    if (!chapter) return
    let cancelled = false
    const saved = readMediaProgress(work.sourceId, work.url, chapter.url)
    setItems(null)
    setLine(saved?.line || 0)
    lineRef.current = saved?.line || 0
    timeRef.current = saved?.currentTime || 0
    setError(null)
    setPanel(null)
    api<{ items: string[] }>('/content', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then(body => {
      if (!cancelled) setItems(body.items || [])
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
    if (media.current) media.current.playbackRate = shell.settings.playbackRate
  }, [shell.settings.playbackRate, src])

  useActivate(() => {
    aliveRef.current = true
    const node = media.current
    if (node) void node.play().catch(() => {})
  })

  useUnactivate(() => {
    aliveRef.current = false
    persistProgress()
    media.current?.pause()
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

  const restoreTime = React.useCallback((node: HTMLMediaElement) => {
    const target = timeRef.current
    if (target > 0 && Number.isFinite(node.duration) && node.duration > 0) {
      node.currentTime = Math.min(target, Math.max(0, node.duration - 0.25))
    }
    node.playbackRate = shell.settings.playbackRate
    if (aliveRef.current) {
      void node.play().catch(() => {})
    } else {
      node.pause()
    }
  }, [shell.settings.playbackRate])

  const lineOptions = (items || []).map((_, itemIndex) => ({
    value: String(itemIndex),
    label: t('mediaLine', { index: itemIndex + 1 })
  }))
  const lines = items && items.length > 1 ? (
    items.length <= 5 ? (
      <FixedTabs
        id="tdm-media-line"
        label={t('mediaLines')}
        size="sm"
        value={String(line)}
        options={lineOptions}
        onChange={value => {
          persistProgress()
          timeRef.current = 0
          setLine(Number(value))
        }}
      />
    ) : (
      <ScrollTabs
        id="tdm-media-line-tabs"
        label={t('mediaLines')}
        value={String(line)}
        options={lineOptions}
        onChange={value => {
          persistProgress()
          timeRef.current = 0
          setLine(Number(value))
        }}
      />
    )
  ) : null
  const togglePanel = React.useCallback((name: Exclude<ReaderPanel, null>) => {
    setPanel(current => current === name ? null : name)
  }, [])
  const stage = src ? (
    <FadeIn>
      <div className="tdm-media-stage">
        <video
          key={src}
          ref={node => { media.current = node }}
          src={src}
          controls
          autoPlay
          onTimeUpdate={event => { timeRef.current = event.currentTarget.currentTime }}
          onPause={() => { persistProgress() }}
          onLoadedMetadata={event => { restoreTime(event.currentTarget) }}
        />
      </div>
    </FadeIn>
  ) : null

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
        settingsLabel={t('mediaSettings')}
        settingsTitle={t('mediaSettingsTitle')}
        settingsCloseLabel={t('mediaSettingsClose')}
        settingsContent={<PlaybackRatePanel shell={shell} />}
        panel={panel}
        onBack={() => shell.back()}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
        onToggleToc={() => togglePanel('toc')}
        onToggleSettings={() => togglePanel('settings')}
        onClosePanel={() => setPanel(null)}
        onJump={jumpTo}
      />
      <div className="tdm-or-page tdm-or-page--flush">
        {error ? <Fault>{error}</Fault> : null}
        {items === null && !error ? <StateView tone="loading" label={t('mediaLoading')} /> : null}
        {items && items.length === 0 ? <StateView tone="empty" label={t('mediaEmpty')} /> : null}
        {stage}
        {lines ? <div className="tdm-player-tools">{lines}</div> : null}
      </div>
    </article>
  )
}
