import React from 'react'
import { useLocale } from '../locale-context.tsx'
import {
  AudioClockProvider,
  useAudioClock,
  useAudioEngine,
  type PlayMode
} from '../player/audio-session.tsx'
import type { PlaybackSession, Shell } from '../types.ts'
import { Cover, FixedTabs, Spinner } from '../ui.tsx'
import { useWorkFavorite } from '../use-favorite.ts'

const RATES = ['0.75', '1', '1.25', '1.5', '2'] as const

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const whole = Math.floor(seconds)
  const hours = Math.floor(whole / 3600)
  const minutes = Math.floor((whole % 3600) / 60)
  const remain = whole % 60
  if (hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${String(remain).padStart(2, '0')}`
  return `${minutes}:${String(remain).padStart(2, '0')}`
}

function rateLabel(value: string): string {
  return Number(value).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')
}

function PlayGlyph() {
  return (
    <svg className="tdm-music-play__glyph" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M6 3.15v9.7L13.1 8 6 3.15z" />
    </svg>
  )
}

function PauseGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M4.2 2.8h2.4v10.4H4.2V2.8zm5.2 0h2.4v10.4H9.4V2.8z" />
    </svg>
  )
}

function PrevGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="currentColor" d="M3.4 3.6h1.7v10.8H3.4V3.6zm11.3.4L7.2 9l7.5 5V4z" />
    </svg>
  )
}

function NextGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="currentColor" d="M12.9 3.6h1.7v10.8h-1.7V3.6zM3.3 4l7.5 5-7.5 5V4z" />
    </svg>
  )
}

function OrderGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M1.8 3.2h7.2v1.35H1.8V3.2zm0 4.1h7.2v1.35H1.8V7.3zm0 4.15h4.6v1.35H1.8v-1.35zM10.6 8.05l3.6 2.7-3.6 2.7V8.05z" />
    </svg>
  )
}

function RepeatGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M4.6 3.1h4.7V1.7L12.6 4 9.3 6.3V4.9H4.6c-.8 0-1.4.6-1.4 1.4v1H1.8V6.3c0-1.5 1.2-2.8 2.8-2.8zm6.8 9.8H6.7v1.4L3.4 12l3.3-2.3v1.4h4.7c.8 0 1.4-.6 1.4-1.4V8.4h1.4v1.3c0 1.5-1.2 2.8-2.8 2.8z" />
      <path fill="currentColor" d="M7.35 10.7V7.55h.85c.7 0 1.15.38 1.15.98 0 .62-.46 1.02-1.16 1.02h-.4v1.15H7.35zm.85-1.95h.35c.28 0 .45-.14.45-.38s-.17-.36-.45-.36h-.35v.74z" />
    </svg>
  )
}

function VolumeGlyph({ silent }: { silent: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      {silent ? (
        <path fill="currentColor" d="M2.6 6.15h2.15L7.7 3.7v8.6L4.75 9.85H2.6V6.15zm7.55.15 1.7 1.7 1.7-1.7.85.85-1.7 1.7 1.7 1.7-.85.85-1.7-1.7-1.7 1.7-.85-.85 1.7-1.7-1.7-1.7.85-.85z" />
      ) : (
        <path fill="currentColor" d="M2.6 6.15h2.15L7.7 3.7v8.6L4.75 9.85H2.6V6.15zm6.15-.55a3.15 3.15 0 0 1 0 4.8l-.9-.85a1.95 1.95 0 0 0 0-3.1l.9-.85zm1.65-1.45a5.15 5.15 0 0 1 0 7.7l-.9-.85a3.9 3.9 0 0 0 0-6l.9-.85z" />
      )}
    </svg>
  )
}

function ListGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path fill="currentColor" d="M2 3.35h1.45v1.45H2V3.35zm2.85 0H14v1.45H4.85V3.35zM2 7.28h1.45v1.45H2V7.28zm2.85 0H14v1.45H4.85V7.28zM2 11.2h1.45V12.65H2V11.2zm2.85 0H14v1.45H4.85V11.2z" />
    </svg>
  )
}

function ChevronDownGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M4.2 6.6 9 11.4l4.8-4.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function HeartGlyph({ filled }: { filled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d="M7 12.05S1.55 8.75 1.55 5.25C1.55 3.55 2.85 2.3 4.45 2.3c.95 0 1.75.45 2.55 1.35.8-.9 1.6-1.35 2.55-1.35 1.6 0 2.9 1.25 2.9 2.95 0 3.5-5.45 6.8-5.45 6.8z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconControl({
  label,
  pressed,
  expanded,
  disabled,
  controls,
  buttonRef,
  onClick,
  children
}: {
  label: string
  pressed?: boolean
  expanded?: boolean
  disabled?: boolean
  controls?: string
  buttonRef?: React.Ref<HTMLButtonElement>
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      ref={buttonRef}
      className="tdm-music-icon"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      aria-expanded={expanded}
      aria-controls={controls}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function PlayButton({
  loading,
  failed,
  onClick
}: {
  loading: boolean
  failed: boolean
  onClick: () => void
}) {
  const { t } = useLocale()
  const { paused, waiting } = useAudioClock()
  const showSpinner = loading || (waiting && !paused && !failed)
  const showPlay = failed || paused
  const label = failed ? t('mediaRetry') : showPlay ? t('audioPlay') : t('audioPause')
  return (
    <button
      type="button"
      className="tdm-music-play"
      aria-label={label}
      title={label}
      disabled={loading}
      onClick={onClick}
    >
      {showSpinner ? <Spinner size={16} /> : showPlay ? <PlayGlyph /> : <PauseGlyph />}
    </button>
  )
}

function MusicSeek({
  label,
  onBegin,
  onSeek
}: {
  label: string
  onBegin: () => void
  onSeek: (time: number) => void
}) {
  const { currentTime, duration } = useAudioClock()
  const dragging = React.useRef(false)
  const [drag, setDrag] = React.useState<number | null>(null)
  const shown = drag ?? currentTime
  const max = duration > 0 ? duration : 0
  const pct = max > 0 ? Math.min(100, (Math.min(shown, max) / max) * 100) : 0

  function commit(time: number) {
    dragging.current = false
    setDrag(null)
    onSeek(time)
  }

  return (
    <div className="tdm-music-seek">
      <span className="tdm-music-time">{formatTime(shown)}</span>
      <input
        className="tdm-music-range"
        style={{ ['--tdm-pct' as string]: `${pct}%` }}
        type="range"
        min={0}
        max={max || 0}
        step={0.1}
        value={max > 0 ? Math.min(shown, max) : 0}
        aria-label={label}
        aria-valuetext={formatTime(shown)}
        disabled={max <= 0}
        onPointerDown={event => {
          dragging.current = true
          onBegin()
          setDrag(currentTime)
          try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* ignore */ }
        }}
        onChange={event => {
          const time = Number(event.currentTarget.value)
          if (dragging.current) setDrag(time)
          else onSeek(time)
        }}
        onPointerUp={event => {
          if (!dragging.current) return
          commit(Number(event.currentTarget.value))
        }}
        onLostPointerCapture={event => {
          if (!dragging.current) return
          commit(Number(event.currentTarget.value))
        }}
      />
      <span className="tdm-music-time">{formatTime(duration)}</span>
    </div>
  )
}

export function MusicBar({
  shell,
  suppressed = false,
  routeKey = ''
}: {
  shell: Shell
  /** Hide and pause while a video theater page is active. */
  suppressed?: boolean
  routeKey?: string
}) {
  const session = shell.nowPlaying
  if (!session) return null
  return (
    <MusicBarBody
      shell={shell}
      session={session}
      suppressed={suppressed}
      routeKey={routeKey}
    />
  )
}

function MusicBarBody({
  shell,
  session,
  suppressed,
  routeKey
}: {
  shell: Shell
  session: PlaybackSession
  suppressed: boolean
  routeKey: string
}) {
  const { t } = useLocale()
  const { work, chapters, index } = session
  const chapter = chapters[index]
  const [mode, setMode] = React.useState<PlayMode>('order')
  const [volume, setVolume] = React.useState(1)
  const [muted, setMuted] = React.useState(false)
  const [stageOpen, setStageOpen] = React.useState(false)
  const [queueOpen, setQueueOpen] = React.useState(false)
  const queueRef = React.useRef<HTMLElement>(null)
  const queueButtonRef = React.useRef<HTMLButtonElement>(null)
  const collapseRef = React.useRef<HTMLButtonElement>(null)
  const engine = useAudioEngine({ shell, session, suppressed, mode, volume, muted })

  React.useEffect(() => {
    setStageOpen(false)
    setQueueOpen(false)
  }, [routeKey])

  React.useEffect(() => {
    if (!suppressed) return
    setStageOpen(false)
    setQueueOpen(false)
  }, [suppressed])

  React.useEffect(() => {
    if (!queueOpen) return
    function onPointer(event: PointerEvent) {
      const target = event.target
      if (!(target instanceof Node)) return
      if (queueRef.current?.contains(target)) return
      if (queueButtonRef.current?.contains(target)) return
      setQueueOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setQueueOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [queueOpen])

  React.useEffect(() => {
    if (!stageOpen || queueOpen) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setStageOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [stageOpen, queueOpen])

  const chapterTitle = chapter?.name || work.name
  const position = t('chapterOf', {
    current: chapters.length === 0 ? 0 : index + 1,
    total: chapters.length
  })
  const detail = work.name ? `${work.name} · ${position}` : position
  const failed = engine.playbackFailed || Boolean(engine.error) || (engine.items !== null && engine.items.length === 0)
  const loading = engine.items === null && !engine.error
  const status = engine.playbackFailed
    ? t('mediaPlaybackFailed')
    : engine.error
      ? engine.error
      : engine.items === null
        ? t('mediaLoading')
        : engine.items.length === 0
          ? t('mediaEmpty')
          : detail
  const modeLabel = mode === 'repeat' ? t('audioModeRepeat') : t('audioModeOrder')
  const silent = muted || volume <= 0
  const showStage = stageOpen && !suppressed
  const showQueue = queueOpen && !suppressed

  React.useEffect(() => {
    if (showStage) collapseRef.current?.focus()
  }, [showStage])

  function shift(delta: number) {
    engine.persist()
    shell.shiftNowPlaying(delta)
  }

  function clearQueue() {
    engine.persist()
    shell.clearNowPlaying()
  }

  function toggleStage() {
    setStageOpen(open => !open)
  }

  const rateValue = String(shell.settings.playbackRate)
  const rate = (RATES as readonly string[]).includes(rateValue) ? rateValue : '1'
  const rateOptions = RATES.map(item => ({ value: item, label: rateLabel(item) }))

  return (
    <AudioClockProvider store={engine.clock}>
      {engine.audio}
      {showStage ? (
        <div className="tdm-music-stage" id="tdm-music-stage" role="dialog" aria-label={t('audioOpen')}>
          <div className="tdm-music-stage__bar">
            <IconControl buttonRef={collapseRef} label={t('audioCollapse')} onClick={() => setStageOpen(false)}>
              <ChevronDownGlyph />
            </IconControl>
          </div>
          <div className="tdm-music-stage__body">
            <Cover src={work.cover} title={work.name || t('audioFallbackInitial')} width={220} height={220} />
            <h2 className="tdm-music-stage__title">{chapterTitle}</h2>
            {work.name ? <p className="tdm-music-stage__work">{work.name}</p> : null}
            <p className="tdm-music-stage__index">{position}</p>
          </div>
        </div>
      ) : null}
      {suppressed ? null : (
        <div className="tdm-music-dock">
          {showQueue ? (
            <aside
              className="tdm-music-queue"
              id="tdm-music-queue"
              ref={queueRef}
              role="dialog"
              aria-label={t('audioQueue')}
            >
              <div className="tdm-music-queue__head">
                <strong className="tdm-music-queue__title">{t('audioQueue')}</strong>
                <span className="tdm-music-queue__count">{position}</span>
                <button type="button" className="tdm-music-queue__clear" onClick={clearQueue}>
                  {t('audioClear')}
                </button>
              </div>
              <QueueList
                chapters={chapters}
                index={index}
                onJump={next => shell.jumpNowPlaying(next)}
              />
              <div className="tdm-music-queue__foot">
                <div className="tdm-music-queue__rate">
                  <span className="tdm-music-queue__label">{t('settingsRate')}</span>
                  <FixedTabs
                    id="tdm-music-rate"
                    label={t('settingsRate')}
                    size="sm"
                    value={rate as (typeof RATES)[number]}
                    options={rateOptions}
                    onChange={value => {
                      const next = Number(value)
                      if (Math.abs(next - shell.settings.playbackRate) < 0.01) return
                      void shell.updateSettings({ playbackRate: next })
                    }}
                  />
                </div>
                {engine.items && engine.items.length > 1 ? (
                  <select
                    className="tdm-music-line"
                    aria-label={t('mediaLines')}
                    value={String(engine.line)}
                    onChange={event => engine.chooseLine(Number(event.target.value))}
                  >
                    {engine.items.map((_, itemIndex) => (
                      <option key={itemIndex} value={String(itemIndex)}>
                        {t('mediaLine', { index: itemIndex + 1 })}
                      </option>
                    ))}
                  </select>
                ) : null}
              </div>
            </aside>
          ) : null}
          <div className="tdm-music-bar" role="region" aria-label={t('audioBar')}>
            <div className="tdm-music-lead">
              <button
                type="button"
                className="tdm-music-cover"
                aria-label={t('audioOpen')}
                aria-expanded={stageOpen}
                aria-controls="tdm-music-stage"
                onClick={toggleStage}
              >
                <Cover src={work.cover} title={work.name || t('audioFallbackInitial')} width={48} height={48} />
              </button>
              <div className="tdm-music-meta">
                <div className="tdm-music-name">
                  <button type="button" className="tdm-music-title" onClick={toggleStage}>
                    {chapterTitle}
                  </button>
                  <WorkLike key={`${work.sourceId}\0${work.url}`} work={work} />
                </div>
                <p className={failed ? 'tdm-music-sub tdm-music-sub--error' : 'tdm-music-sub'}>
                  <span className="tdm-music-sub__text">{status}</span>
                  {failed ? (
                    <button type="button" className="tdm-music-retry" onClick={engine.retry}>
                      {t('mediaRetry')}
                    </button>
                  ) : null}
                </p>
              </div>
            </div>
            <div className="tdm-music-center">
              <div className="tdm-music-transport">
                <IconControl
                  label={modeLabel}
                  pressed={mode === 'repeat'}
                  onClick={() => setMode(current => current === 'order' ? 'repeat' : 'order')}
                >
                  {mode === 'repeat' ? <RepeatGlyph /> : <OrderGlyph />}
                </IconControl>
                <IconControl label={t('audioPrev')} disabled={index <= 0} onClick={() => shift(-1)}>
                  <PrevGlyph />
                </IconControl>
                <PlayButton loading={loading} failed={failed} onClick={engine.toggle} />
                <IconControl
                  label={t('audioNext')}
                  disabled={index >= chapters.length - 1}
                  onClick={() => shift(1)}
                >
                  <NextGlyph />
                </IconControl>
              </div>
              <MusicSeek label={t('audioProgress')} onBegin={engine.beginDrag} onSeek={engine.seek} />
            </div>
            <div className="tdm-music-tools">
              <div className="tdm-music-volume">
                <IconControl label={silent ? t('audioUnmute') : t('audioMute')} pressed={silent} onClick={() => {
                  if (silent) {
                    setMuted(false)
                    if (volume <= 0) setVolume(1)
                  } else {
                    setMuted(true)
                  }
                }}
                >
                  <VolumeGlyph silent={silent} />
                </IconControl>
                <input
                  className="tdm-music-range tdm-music-volume__range"
                  style={{ ['--tdm-pct' as string]: `${Math.round((silent ? 0 : volume) * 100)}%` }}
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={silent ? 0 : volume}
                  aria-label={t('audioVolume')}
                  onChange={event => {
                    const next = Number(event.target.value)
                    setVolume(next)
                    setMuted(next <= 0)
                  }}
                />
              </div>
              <button
                type="button"
                ref={queueButtonRef}
                className={queueOpen ? 'tdm-music-icon tdm-music-icon--on' : 'tdm-music-icon'}
                aria-label={t('audioQueue')}
                title={t('audioQueue')}
                aria-expanded={queueOpen}
                aria-controls="tdm-music-queue"
                onClick={() => setQueueOpen(open => !open)}
              >
                <ListGlyph />
              </button>
            </div>
          </div>
        </div>
      )}
    </AudioClockProvider>
  )
}

function WorkLike({ work }: { work: PlaybackSession['work'] }) {
  const { t } = useLocale()
  const { favorite, toggleFavorite } = useWorkFavorite(work)
  return (
    <button
      type="button"
      className={favorite ? 'tdm-music-like tdm-music-like--on' : 'tdm-music-like'}
      aria-label={favorite ? t('catalogFavorited') : t('catalogFavorite')}
      aria-pressed={favorite}
      title={favorite ? t('catalogFavorited') : t('catalogFavorite')}
      onClick={() => { void toggleFavorite(work) }}
    >
      <HeartGlyph filled={favorite} />
    </button>
  )
}

function QueueList({
  chapters,
  index,
  onJump
}: {
  chapters: PlaybackSession['chapters']
  index: number
  onJump: (index: number) => void
}) {
  const listRef = React.useRef<HTMLOListElement>(null)
  React.useEffect(() => {
    const list = listRef.current
    const current = list?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!list || !current) return
    const listBox = list.getBoundingClientRect()
    const itemBox = current.getBoundingClientRect()
    list.scrollTop += itemBox.top - listBox.top - (list.clientHeight - itemBox.height) / 2
  }, [index])
  return (
    <ol className="tdm-music-queue__list" ref={listRef}>
      {chapters.map((item, itemIndex) => (
        <li key={`${item.url}\0${itemIndex}`}>
          <button
            type="button"
            className="tdm-music-queue__item"
            aria-current={itemIndex === index ? 'true' : undefined}
            onClick={() => onJump(itemIndex)}
          >
            <span className="tdm-music-queue__index">{itemIndex + 1}</span>
            <span className="tdm-music-queue__name">{item.name}</span>
          </button>
        </li>
      ))}
    </ol>
  )
}
