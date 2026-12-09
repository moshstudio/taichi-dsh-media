import React from 'react'
import Artplayer, { type Setting } from 'artplayer'
import { useActivate, useUnactivate } from 'react-activation'
import { attachHls, destroyHls, looksLikeHls } from './hls.ts'

export type ArtVideoLine = {
  value: string
  label: string
}

const LINE_SETTING = 'tdm-line'

let playerDefaults = false

function installPlayerDefaults() {
  if (playerDefaults) return
  playerDefaults = true
  Artplayer.PLAYBACK_RATE = [0.75, 1, 1.25, 1.5, 2]
  Artplayer.SEEK_STEP = 10
  Artplayer.CONTEXTMENU = false
}

function themeColor() {
  const probe = document.createElement('span')
  probe.style.color = 'var(--dsw-alias-brand-primary)'
  document.body.appendChild(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  if (!color || color === 'var(--dsw-alias-brand-primary)') return '#3b82f6'
  return color
}

function lineSetting(
  lines: ArtVideoLine[],
  line: number,
  label: string,
  onLine: (index: number) => void
): Setting | null {
  if (lines.length <= 1) return null
  return {
    name: LINE_SETTING,
    html: label,
    tooltip: lines[line]?.label || lines[0]?.label || '',
    selector: lines.map((item, index) => ({
      name: `${LINE_SETTING}-${index}`,
      html: item.label,
      default: index === line
    })),
    onSelect(item) {
      const index = Number(String(item.name || '').slice(`${LINE_SETTING}-`.length))
      if (Number.isInteger(index)) onLine(index)
      return String(item.html)
    }
  }
}

export function ArtVideo({
  url,
  playbackRate,
  initialTime,
  lines,
  line,
  linesLabel,
  lang,
  onTime,
  onPause,
  onRate,
  onLine,
  onError
}: {
  url: string
  playbackRate: number
  initialTime: number
  lines: ArtVideoLine[]
  line: number
  linesLabel: string
  lang: 'zh-cn' | 'en'
  onTime: (time: number) => void
  onPause: () => void
  onRate: (rate: number) => void
  onLine: (index: number) => void
  onError: (message: string) => void
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const artRef = React.useRef<Artplayer | null>(null)
  const aliveRef = React.useRef(true)
  const urlRef = React.useRef(url)
  const mountedUrl = React.useRef(url)
  const rateRef = React.useRef(playbackRate)
  const initialRef = React.useRef(initialTime)
  const restoredFor = React.useRef('')
  const lineRef = React.useRef(line)
  const linesRef = React.useRef(lines)
  const linesLabelRef = React.useRef(linesLabel)
  const langRef = React.useRef(lang)
  const onTimeRef = React.useRef(onTime)
  const onPauseRef = React.useRef(onPause)
  const onRateRef = React.useRef(onRate)
  const onLineRef = React.useRef(onLine)
  const onErrorRef = React.useRef(onError)
  const [ready, setReady] = React.useState(false)
  urlRef.current = url
  rateRef.current = playbackRate
  initialRef.current = initialTime
  lineRef.current = line
  linesRef.current = lines
  linesLabelRef.current = linesLabel
  langRef.current = lang
  onTimeRef.current = onTime
  onPauseRef.current = onPause
  onRateRef.current = onRate
  onLineRef.current = onLine
  onErrorRef.current = onError

  const report = React.useCallback((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error || '')
    onErrorRef.current(message)
  }, [])

  React.useEffect(() => {
    const container = box.current
    if (!container) return
    installPlayerDefaults()
    const opening = urlRef.current
    mountedUrl.current = opening
    let cancelled = false
    const streams = lineSetting(linesRef.current, lineRef.current, linesLabelRef.current, index => {
      if (index !== lineRef.current) onLineRef.current(index)
    })
    const art = new Artplayer({
      container,
      url: opening,
      type: looksLikeHls(opening) ? 'm3u8' : '',
      theme: themeColor(),
      lang: langRef.current,
      autoplay: true,
      playbackRate: true,
      setting: true,
      fullscreen: true,
      fullscreenWeb: true,
      pip: true,
      hotkey: true,
      playsInline: true,
      miniProgressBar: true,
      settings: streams ? [streams] : [],
      customType: {
        m3u8(video, nextUrl, player) {
          attachHls(video, nextUrl, player, message => onErrorRef.current(message))
        }
      }
    })
    const restore = () => {
      if (art.isDestroy) return
      if (!Number.isFinite(art.duration) || art.duration <= 0) return
      if (restoredFor.current === urlRef.current) return
      restoredFor.current = urlRef.current
      const target = initialRef.current
      if (target > 0) art.currentTime = Math.min(target, Math.max(0, art.duration - 0.25))
      if (art.playbackRate !== rateRef.current) art.playbackRate = rateRef.current
      if (!aliveRef.current) art.pause()
    }
    art.on('ready', () => {
      if (cancelled) return
      if (art.playbackRate !== rateRef.current) art.playbackRate = rateRef.current
      setReady(true)
    })
    art.on('video:loadedmetadata', restore)
    art.on('video:durationchange', restore)
    art.on('video:timeupdate', () => { onTimeRef.current(art.currentTime) })
    art.on('video:pause', () => {
      onTimeRef.current(art.currentTime)
      onPauseRef.current()
    })
    art.on('video:ratechange', () => {
      const rate = Number(art.playbackRate)
      if (Number.isFinite(rate)) onRateRef.current(rate)
    })
    art.on('video:play', () => {
      if (!aliveRef.current) art.pause()
    })
    art.on('video:error', error => { report(error) })
    art.on('error', error => { report(error) })
    art.on('destroy', () => { destroyHls(art) })
    artRef.current = art
    return () => {
      cancelled = true
      artRef.current = null
      setReady(false)
      if (!art.isDestroy) art.destroy(true)
    }
  }, [report])

  React.useEffect(() => {
    const art = artRef.current
    if (!art || art.isDestroy || !ready) return
    if (url === mountedUrl.current) return
    mountedUrl.current = url
    restoredFor.current = ''
    destroyHls(art)
    art.type = looksLikeHls(url) ? 'm3u8' : ''
    void art.switchUrl(url).catch(error => { report(error) })
  }, [url, ready, report])

  React.useEffect(() => {
    const art = artRef.current
    if (!art || art.isDestroy || !ready) return
    if (art.playbackRate !== playbackRate) art.playbackRate = playbackRate
  }, [playbackRate, ready])

  const lineSignature = `${line}\u0000${linesLabel}\u0000${lines.map(item => item.label).join('\u0001')}`
  React.useEffect(() => {
    const art = artRef.current
    if (!art || art.isDestroy || !ready) return
    const next = lineSetting(lines, line, linesLabel, index => {
      if (index !== lineRef.current) onLineRef.current(index)
    })
    if (!next) {
      if (art.setting.find(LINE_SETTING)) art.setting.remove(LINE_SETTING)
      return
    }
    art.setting.update(next)
  }, [lineSignature, ready, line, lines, linesLabel])

  useActivate(() => {
    aliveRef.current = true
    const art = artRef.current
    if (art && !art.isDestroy) void art.play().catch(() => {})
  })

  useUnactivate(() => {
    aliveRef.current = false
    const art = artRef.current
    if (!art || art.isDestroy) return
    onTimeRef.current(art.currentTime)
    art.pause()
    onPauseRef.current()
  })

  return <div ref={box} className="tdm-media-theater" />
}
