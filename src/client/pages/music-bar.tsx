import React from 'react'
import { IconChevronLeftOutlineRegular, IconChevronRightOutlineRegular, IconPlayOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import { readMediaProgress, writeMediaProgress } from '../session-cache.ts'
import type { PlaybackSession, Shell } from '../types.ts'
import { Cover, IconButton } from '../ui.tsx'

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const whole = Math.floor(seconds)
  const minutes = Math.floor(whole / 60)
  const remain = whole % 60
  return `${minutes}:${String(remain).padStart(2, '0')}`
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="2.5" y="2" width="3" height="10" rx="0.5" fill="currentColor" />
      <rect x="8.5" y="2" width="3" height="10" rx="0.5" fill="currentColor" />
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

export function MusicBar({ shell }: { shell: Shell }) {
  const session = shell.nowPlaying
  if (!session) return null
  const chapter = session.chapters[session.index]
  return (
    <MusicBarBody
      key={`${session.work.sourceId}\0${session.work.url}\0${chapter?.url || session.index}`}
      shell={shell}
      session={session}
    />
  )
}

function MusicBarBody({
  shell,
  session
}: {
  shell: Shell
  session: PlaybackSession
}) {
  const { t } = useLocale()
  const { work, chapters, index } = session
  const chapter = chapters[index]
  const chapterUrl = chapter?.url || ''
  const media = React.useRef<HTMLAudioElement | null>(null)
  const lineRef = React.useRef(0)
  const timeRef = React.useRef(0)
  const [items, setItems] = React.useState<string[] | null>(null)
  const [line, setLine] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [currentTime, setCurrentTime] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  lineRef.current = line

  const persistProgress = React.useCallback(() => {
    if (!chapterUrl) return
    const node = media.current
    const time = node && Number.isFinite(node.currentTime) ? node.currentTime : timeRef.current
    timeRef.current = time
    writeMediaProgress(work.sourceId, work.url, chapterUrl, {
      line: lineRef.current,
      currentTime: time
    })
  }, [work.sourceId, work.url, chapterUrl])

  const workRef = React.useRef(work)
  workRef.current = work
  const chapterName = chapter?.name || ''

  React.useEffect(() => {
    if (!chapterUrl) return
    let cancelled = false
    const saved = readMediaProgress(work.sourceId, work.url, chapterUrl)
    setItems(null)
    setLine(saved?.line || 0)
    lineRef.current = saved?.line || 0
    timeRef.current = saved?.currentTime || 0
    setCurrentTime(saved?.currentTime || 0)
    setDuration(0)
    setPaused(false)
    setError(null)
    const entry = workRef.current
    api<{ items: string[] }>('/content', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: chapterUrl })
    }).then(body => {
      if (!cancelled) setItems(body.items || [])
    }).catch(err => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err))
    })
    api('/library', {
      method: 'POST',
      body: JSON.stringify({
        action: 'open',
        entry: { ...entry, progressUrl: chapterUrl, progressName: chapterName }
      })
    }).catch(() => {})
    return () => {
      cancelled = true
      persistProgress()
    }
  }, [work.sourceId, work.url, chapterUrl, chapterName, persistProgress])

  const src = items?.[line] || ''
  React.useEffect(() => {
    if (media.current) media.current.playbackRate = shell.settings.playbackRate
  }, [shell.settings.playbackRate, src])

  const restoreTime = React.useCallback((node: HTMLAudioElement) => {
    const target = timeRef.current
    if (target > 0 && Number.isFinite(node.duration) && node.duration > 0) {
      node.currentTime = Math.min(target, Math.max(0, node.duration - 0.25))
    }
    node.playbackRate = shell.settings.playbackRate
    setDuration(Number.isFinite(node.duration) ? node.duration : 0)
    void node.play().catch(() => { setPaused(true) })
  }, [shell.settings.playbackRate])

  const chapterTitle = chapter?.name || work.name
  const status = error
    ? error
    : items === null
      ? t('mediaLoading')
      : items.length === 0
        ? t('mediaEmpty')
        : work.name
  const atStart = index <= 0
  const atEnd = index >= chapters.length - 1

  function toggle() {
    const node = media.current
    if (!node || !src) return
    if (node.paused) void node.play().catch(() => {})
    else node.pause()
  }

  function shift(delta: number) {
    persistProgress()
    shell.shiftNowPlaying(delta)
  }

  function chooseLine(value: string) {
    persistProgress()
    timeRef.current = 0
    setCurrentTime(0)
    setLine(Number(value))
  }

  function close() {
    persistProgress()
    media.current?.pause()
    shell.clearNowPlaying()
  }

  return (
    <div className="tdm-music-bar" role="region" aria-label={t('audioBar')}>
      <Cover src={work.cover} title={work.name || t('audioFallbackInitial')} width={44} height={44} />
      <div className="tdm-music-bar__meta">
        <p className="tdm-music-bar__title">{chapterTitle}</p>
        <p className="tdm-music-bar__sub">{status}</p>
      </div>
      <div className="tdm-music-bar__transport">
        <IconButton
          label={t('audioPrev')}
          disabled={atStart}
          icon={<IconChevronLeftOutlineRegular size={14} />}
          onClick={() => shift(-1)}
        />
        <IconButton
          label={paused || !src ? t('audioPlay') : t('audioPause')}
          disabled={!src}
          icon={paused || !src ? <IconPlayOutlineRegular size={14} /> : <PauseIcon />}
          onClick={toggle}
        />
        <IconButton
          label={t('audioNext')}
          disabled={atEnd}
          icon={<IconChevronRightOutlineRegular size={14} />}
          onClick={() => shift(1)}
        />
      </div>
      <div className="tdm-music-bar__seek">
        <span className="tdm-music-bar__time">{formatTime(currentTime)}</span>
        <input
          className="tdm-music-bar__range"
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(currentTime, duration || 0)}
          aria-label={t('audioProgress')}
          disabled={!src || duration <= 0}
          onChange={event => {
            const time = Number(event.target.value)
            const node = media.current
            if (node) node.currentTime = time
            timeRef.current = time
            setCurrentTime(time)
          }}
        />
        <span className="tdm-music-bar__time">{formatTime(duration)}</span>
      </div>
      {items && items.length > 1 ? (
        <select
          className="tdm-music-bar__line"
          aria-label={t('mediaLines')}
          value={String(line)}
          onChange={event => chooseLine(event.target.value)}
        >
          {items.map((_, itemIndex) => (
            <option key={itemIndex} value={String(itemIndex)}>
              {t('mediaLine', { index: itemIndex + 1 })}
            </option>
          ))}
        </select>
      ) : null}
      <IconButton label={t('audioClose')} icon={<CloseIcon />} onClick={close} />
      {src ? (
        <audio
          className="tdm-music-bar__audio"
          key={src}
          ref={node => { media.current = node }}
          src={src}
          autoPlay
          onTimeUpdate={event => {
            timeRef.current = event.currentTarget.currentTime
            setCurrentTime(event.currentTarget.currentTime)
          }}
          onDurationChange={event => {
            const next = event.currentTarget.duration
            setDuration(Number.isFinite(next) ? next : 0)
          }}
          onPlay={() => setPaused(false)}
          onPause={event => {
            if (event.currentTarget !== media.current) return
            persistProgress()
            setPaused(true)
          }}
          onEnded={() => {
            persistProgress()
            if (index < chapters.length - 1) shell.shiftNowPlaying(1)
            else setPaused(true)
          }}
          onLoadedMetadata={event => { restoreTime(event.currentTarget) }}
        />
      ) : null}
    </div>
  )
}
