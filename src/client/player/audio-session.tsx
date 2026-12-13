import React from 'react'
import { api } from '../api.ts'
import { readMediaProgress, writeMediaProgress } from '../session-cache.ts'
import type { PlaybackSession, Shell } from '../types.ts'

export type PlayMode = 'order' | 'repeat'

export type ClockSnapshot = {
  currentTime: number
  duration: number
  paused: boolean
  waiting: boolean
}

type ClockStore = {
  get: () => ClockSnapshot
  set: (patch: Partial<ClockSnapshot>) => void
  subscribe: (listener: () => void) => () => void
}

type BoundChapter = {
  sourceId: string
  workUrl: string
  chapterUrl: string
}

const ClockContext = React.createContext<ClockStore | null>(null)

function createClock(): ClockStore {
  let snapshot: ClockSnapshot = { currentTime: 0, duration: 0, paused: true, waiting: false }
  const listeners = new Set<() => void>()
  return {
    get: () => snapshot,
    set(patch) {
      const next = { ...snapshot, ...patch }
      if (
        next.currentTime === snapshot.currentTime
        && next.duration === snapshot.duration
        && next.paused === snapshot.paused
        && next.waiting === snapshot.waiting
      ) return
      snapshot = next
      listeners.forEach(listener => listener())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    }
  }
}

export function AudioClockProvider({
  store,
  children
}: {
  store: ClockStore
  children: React.ReactNode
}) {
  return <ClockContext.Provider value={store}>{children}</ClockContext.Provider>
}

export function useAudioClock(): ClockSnapshot {
  const fallback = React.useRef<ClockStore | null>(null)
  if (!fallback.current) fallback.current = createClock()
  const store = React.useContext(ClockContext) ?? fallback.current
  return React.useSyncExternalStore(store.subscribe, store.get, store.get)
}

function bindMediaSession(
  session: PlaybackSession,
  onToggle: () => void,
  onShift: (delta: number) => void
) {
  const media = navigator.mediaSession
  if (!media) return () => {}
  const chapter = session.chapters[session.index]
  try {
    media.metadata = new MediaMetadata({
      title: chapter?.name || session.work.name || '',
      artist: session.work.name || '',
      album: session.work.name || '',
      artwork: session.work.cover ? [{ src: session.work.cover }] : []
    })
  } catch {
    media.metadata = null
  }
  const setHandler = (name: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
    try { media.setActionHandler(name, handler) } catch { /* unsupported */ }
  }
  setHandler('play', () => onToggle())
  setHandler('pause', () => onToggle())
  setHandler('previoustrack', () => onShift(-1))
  setHandler('nexttrack', () => onShift(1))
  return () => {
    setHandler('play', null)
    setHandler('pause', null)
    setHandler('previoustrack', null)
    setHandler('nexttrack', null)
  }
}

export function useAudioEngine({
  shell,
  session,
  suppressed,
  mode,
  volume,
  muted
}: {
  shell: Shell
  session: PlaybackSession
  suppressed: boolean
  mode: PlayMode
  volume: number
  muted: boolean
}) {
  const { work, chapters, index } = session
  const chapter = chapters[index]
  const chapterUrl = chapter?.url || ''
  const clockRef = React.useRef<ClockStore | null>(null)
  if (!clockRef.current) clockRef.current = createClock()
  const clock = clockRef.current

  const media = React.useRef<HTMLAudioElement | null>(null)
  const lineRef = React.useRef(0)
  const timeRef = React.useRef(0)
  const draggingRef = React.useRef(false)
  const pausedBySuppress = React.useRef(false)
  const boundRef = React.useRef<BoundChapter>({ sourceId: work.sourceId, workUrl: work.url, chapterUrl })
  const modeRef = React.useRef(mode)
  const suppressedRef = React.useRef(suppressed)
  const volumeRef = React.useRef(volume)
  const mutedRef = React.useRef(muted)
  const rateRef = React.useRef(shell.settings.playbackRate)
  const shellRef = React.useRef(shell)
  const indexRef = React.useRef(index)
  const chapterCountRef = React.useRef(chapters.length)
  modeRef.current = mode
  suppressedRef.current = suppressed
  volumeRef.current = volume
  mutedRef.current = muted
  rateRef.current = shell.settings.playbackRate
  shellRef.current = shell
  indexRef.current = index
  chapterCountRef.current = chapters.length

  const [items, setItems] = React.useState<string[] | null>(null)
  const [line, setLine] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)
  const [playbackFailed, setPlaybackFailed] = React.useState(false)
  const [fetchId, setFetchId] = React.useState(0)
  lineRef.current = line

  const workRef = React.useRef(work)
  workRef.current = work
  const chapterName = chapter?.name || ''

  const readTime = React.useCallback(() => {
    const node = media.current
    if (!node || !node.isConnected || node.readyState < 1 || !Number.isFinite(node.currentTime)) return timeRef.current
    return node.currentTime
  }, [])

  const persist = React.useCallback(() => {
    const bound = boundRef.current
    if (!bound.chapterUrl) return
    const time = readTime()
    timeRef.current = time
    writeMediaProgress(bound.sourceId, bound.workUrl, bound.chapterUrl, {
      line: lineRef.current,
      currentTime: time
    })
  }, [readTime])

  React.useEffect(() => {
    if (!chapterUrl) return
    let cancelled = false
    const sourceId = work.sourceId
    const workUrl = work.url
    const saved = readMediaProgress(sourceId, workUrl, chapterUrl)
    const savedLine = saved?.line || 0
    const savedTime = saved?.currentTime || 0
    boundRef.current = { sourceId, workUrl, chapterUrl }
    lineRef.current = savedLine
    timeRef.current = savedTime
    setItems(null)
    setLine(savedLine)
    setError(null)
    setPlaybackFailed(false)
    clock.set({ currentTime: savedTime, duration: 0, paused: true, waiting: true })
    const entry = workRef.current
    api<{ items: string[] }>('/content', {
      method: 'POST',
      body: JSON.stringify({ sourceId, url: chapterUrl })
    }).then(body => {
      if (cancelled) return
      const next = body.items || []
      setItems(next)
      setLine(current => {
        const clamped = next.length === 0 ? 0 : Math.min(current, next.length - 1)
        lineRef.current = clamped
        return clamped
      })
    }).catch(err => {
      if (!cancelled) {
        setItems([])
        setError(err instanceof Error ? err.message : String(err))
        clock.set({ waiting: false, paused: true })
      }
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
      const node = media.current
      const time = node && node.isConnected && node.readyState >= 1 && Number.isFinite(node.currentTime)
        ? node.currentTime
        : timeRef.current
      writeMediaProgress(sourceId, workUrl, chapterUrl, {
        line: lineRef.current,
        currentTime: time
      })
    }
  }, [work.sourceId, work.url, chapterUrl, chapterName, fetchId, clock])

  React.useEffect(() => {
    const save = () => persist()
    window.addEventListener('pagehide', save)
    const timer = window.setInterval(() => {
      const node = media.current
      if (node && !node.paused) persist()
    }, 5000)
    return () => {
      window.removeEventListener('pagehide', save)
      window.clearInterval(timer)
      persist()
    }
  }, [persist])

  const src = items?.[line] || ''

  React.useEffect(() => {
    const node = media.current
    if (!node) return
    node.playbackRate = shell.settings.playbackRate
  }, [shell.settings.playbackRate, src])

  React.useEffect(() => {
    const node = media.current
    if (!node) return
    node.muted = muted
    node.volume = volume
  }, [muted, volume, src])

  React.useEffect(() => {
    const node = media.current
    if (!node || !src) return
    if (suppressed) {
      const intendPlay = !node.paused || !clock.get().paused
      if (!node.paused) persist()
      node.pause()
      if (intendPlay) pausedBySuppress.current = true
      return
    }
    if (pausedBySuppress.current) {
      pausedBySuppress.current = false
      void node.play().catch(() => { clock.set({ paused: true, waiting: false }) })
    }
  }, [suppressed, src, persist, clock])

  const applyLevel = React.useCallback((node: HTMLAudioElement) => {
    node.playbackRate = rateRef.current
    node.muted = mutedRef.current
    node.volume = volumeRef.current
  }, [])

  const restoreTime = React.useCallback((node: HTMLAudioElement) => {
    const target = timeRef.current
    if (target > 0 && Number.isFinite(node.duration) && node.duration > 0) {
      try {
        node.currentTime = Math.min(target, Math.max(0, node.duration - 0.25))
      } catch { /* seek before metadata is ready */ }
    }
    applyLevel(node)
    const duration = Number.isFinite(node.duration) ? node.duration : 0
    const currentTime = Number.isFinite(node.currentTime) ? node.currentTime : 0
    timeRef.current = currentTime
    if (suppressedRef.current) {
      pausedBySuppress.current = true
      node.pause()
      clock.set({ duration, currentTime, paused: true, waiting: false })
      return
    }
    clock.set({ duration, currentTime, waiting: true, paused: false })
    void node.play().then(() => {
      if (suppressedRef.current) node.pause()
    }).catch(() => { clock.set({ paused: true, waiting: false }) })
  }, [applyLevel, clock])

  const toggle = React.useCallback(() => {
    if (error || playbackFailed || (items !== null && items.length === 0)) {
      setError(null)
      setPlaybackFailed(false)
      if (media.current && src) {
        const time = timeRef.current
        media.current.load()
        timeRef.current = time
        return
      }
      setFetchId(id => id + 1)
      return
    }
    const node = media.current
    if (!node || !src) return
    if (node.paused) void node.play().catch(() => { clock.set({ paused: true, waiting: false }) })
    else node.pause()
  }, [clock, error, items, playbackFailed, src])

  const seek = React.useCallback((time: number) => {
    const node = media.current
    const next = Number.isFinite(time) ? Math.max(0, time) : 0
    if (node && Number.isFinite(node.duration) && node.duration > 0) {
      try { node.currentTime = Math.min(next, node.duration) } catch { /* ignore */ }
    }
    timeRef.current = next
    draggingRef.current = false
    clock.set({ currentTime: next })
    persist()
  }, [clock, persist])

  const beginDrag = React.useCallback(() => {
    draggingRef.current = true
  }, [])

  const chooseLine = React.useCallback((next: number) => {
    if (next === lineRef.current) return
    persist()
    lineRef.current = next
    setLine(next)
  }, [persist])

  const retry = toggle

  React.useEffect(() => {
    const onToggle = () => toggle()
    const onShift = (delta: number) => {
      persist()
      shellRef.current.shiftNowPlaying(delta)
    }
    return bindMediaSession(session, onToggle, onShift)
  }, [session, persist, toggle])

  const audio = src ? (
    <audio
      className="tdm-music-audio"
      key={`${line}:${src}`}
      ref={node => { media.current = node }}
      src={src}
      preload="auto"
      onTimeUpdate={event => {
        if (draggingRef.current) return
        const currentTime = event.currentTarget.currentTime
        timeRef.current = currentTime
        clock.set({ currentTime })
      }}
      onDurationChange={event => {
        const duration = event.currentTarget.duration
        clock.set({ duration: Number.isFinite(duration) ? duration : 0 })
      }}
      onWaiting={() => { clock.set({ waiting: true }) }}
      onPlaying={() => {
        setPlaybackFailed(false)
        clock.set({ paused: false, waiting: false })
        if (navigator.mediaSession) navigator.mediaSession.playbackState = 'playing'
      }}
      onPlay={() => {
        clock.set({ paused: false })
        if (navigator.mediaSession) navigator.mediaSession.playbackState = 'playing'
      }}
      onPause={event => {
        const node = event.currentTarget
        if (node !== media.current || !node.isConnected) return
        persist()
        clock.set({ paused: true, waiting: false })
        if (navigator.mediaSession) navigator.mediaSession.playbackState = 'paused'
      }}
      onEnded={() => {
        if (modeRef.current === 'repeat') {
          const node = media.current
          if (!node || !Number.isFinite(node.duration) || node.duration <= 0) {
            clock.set({ paused: true, waiting: false })
            return
          }
          node.currentTime = 0
          timeRef.current = 0
          clock.set({ currentTime: 0, paused: false })
          persist()
          void node.play().then(() => {
            if (suppressedRef.current) node.pause()
          }).catch(() => { clock.set({ paused: true }) })
          return
        }
        persist()
        if (indexRef.current < chapterCountRef.current - 1) shellRef.current.shiftNowPlaying(1)
        else clock.set({ paused: true, waiting: false })
      }}
      onLoadedMetadata={event => { restoreTime(event.currentTarget) }}
      onError={event => {
        if (event.currentTarget !== media.current) return
        setPlaybackFailed(true)
        clock.set({ paused: true, waiting: false })
      }}
    />
  ) : null

  return {
    clock,
    items,
    line,
    error,
    playbackFailed,
    src,
    audio,
    toggle,
    seek,
    beginDrag,
    chooseLine,
    retry,
    persist
  }
}
