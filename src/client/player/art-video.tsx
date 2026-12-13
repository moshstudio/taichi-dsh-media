import React from 'react'
import Artplayer, { type Setting } from 'artplayer'
import { useActivate, useUnactivate } from 'react-activation'
import { attachHls, destroyHls, looksLikeHls } from './hls.ts'

export type ArtVideoLine = {
  value: string
  label: string
}

const LINE_SETTING = 'tdm-line'
const TOC_CONTROL = 'tdm-toc'

/** Filled list icon; artplayer styles SVG via `fill`, so stroke-only icons disappear. */
const TOC_ICON_HTML = '<i class="art-icon tdm-art-toc-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zm0 6a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zm0 6a1 1 0 0 1 1-1h10a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1z"/></svg></i>'

function tocControlOption(label: string, onToggle: () => void, open: boolean) {
  return {
    name: TOC_CONTROL,
    position: 'right' as const,
    index: 25,
    tooltip: label,
    html: TOC_ICON_HTML,
    click() {
      onToggle()
    },
    mounted(element: HTMLElement) {
      paintTocControl(element, open)
    }
  }
}

let playerDefaults = false

function installPlayerDefaults() {
  if (playerDefaults) return
  playerDefaults = true
  Artplayer.PLAYBACK_RATE = [0.75, 1, 1.25, 1.5, 2]
  Artplayer.SEEK_STEP = 10
  Artplayer.CONTEXTMENU = false
}

const FALLBACK_THEME = '#3b82f6'

function themeColor(root: HTMLElement) {
  const color = readBrandColor(root) ?? readBrandColor(document.documentElement)
  if (color && isReadableOnBlack(color)) return color
  return FALLBACK_THEME
}

/** Brand token may be missing on `document.body`, so an unresolved `var()` inherits black. */
function readBrandColor(parent: HTMLElement) {
  const probe = document.createElement('span')
  parent.appendChild(probe)
  const inherited = getComputedStyle(probe).color
  probe.style.color = 'var(--dsw-alias-brand-primary)'
  const color = getComputedStyle(probe).color
  probe.remove()
  if (!color || color === inherited || color === 'var(--dsw-alias-brand-primary)' || isTransparent(color)) return null
  return color
}

function isTransparent(color: string) {
  const parts = rgbChannels(color)
  if (!parts) return false
  const alpha = parts.length >= 4 ? parts[3] : 1
  return !Number.isFinite(alpha) || alpha <= 0
}

function isReadableOnBlack(color: string) {
  const parts = rgbChannels(color)
  if (!parts) return true
  const [r, g, b] = parts
  const lin = (channel: number) => {
    const s = channel / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  return (luminance + 0.05) / 0.05 >= 3
}

function rgbChannels(color: string) {
  const match = color.match(/rgba?\(([^)]+)\)/i)
  if (!match) return null
  const parts = match[1].split(',').map(part => Number(part.trim()))
  if (parts.length < 3 || parts.slice(0, 3).some(part => !Number.isFinite(part))) return null
  return parts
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

function paintTocControl(element: HTMLElement | undefined, open: boolean) {
  if (!element) return
  element.setAttribute('aria-pressed', open ? 'true' : 'false')
  element.classList.toggle('art-control-active', open)
  element.classList.toggle('art-control-pressed', open)
}

export function ArtVideo({
  url,
  playbackRate,
  initialTime,
  lines,
  line,
  linesLabel,
  lang,
  tocLabel,
  tocOpen = false,
  onToggleToc,
  onTime,
  onPause,
  onPlayingChange,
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
  /** Always shown in the right control cluster, even for 0/1 episodes. */
  tocLabel: string
  tocOpen?: boolean
  onToggleToc: () => void
  onTime: (time: number) => void
  onPause: () => void
  onPlayingChange?: (playing: boolean) => void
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
  const tocLabelRef = React.useRef(tocLabel)
  const tocOpenRef = React.useRef(tocOpen)
  const onToggleTocRef = React.useRef(onToggleToc)
  const onTimeRef = React.useRef(onTime)
  const onPauseRef = React.useRef(onPause)
  const onPlayingChangeRef = React.useRef(onPlayingChange)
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
  tocLabelRef.current = tocLabel
  tocOpenRef.current = tocOpen
  onToggleTocRef.current = onToggleToc
  onTimeRef.current = onTime
  onPauseRef.current = onPause
  onPlayingChangeRef.current = onPlayingChange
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
      theme: themeColor(container),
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
      controls: [
        tocControlOption(
          tocLabelRef.current,
          () => { onToggleTocRef.current?.() },
          tocOpenRef.current
        )
      ],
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
      onPlayingChangeRef.current?.(false)
    })
    art.on('video:ratechange', () => {
      const rate = Number(art.playbackRate)
      if (Number.isFinite(rate)) onRateRef.current(rate)
    })
    art.on('video:play', () => {
      if (!aliveRef.current) {
        art.pause()
        return
      }
      onPlayingChangeRef.current?.(true)
    })
    art.on('video:waiting', () => {
      onPlayingChangeRef.current?.(false)
    })
    art.on('video:playing', () => {
      if (aliveRef.current) onPlayingChangeRef.current?.(true)
    })
    art.on('video:error', error => { report(error) })
    art.on('error', error => { report(error) })
    art.on('destroy', () => { destroyHls(art) })
    artRef.current = art

    const resize = () => {
      if (!art.isDestroy) art.emit('resize')
    }
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
    observer?.observe(container)

    return () => {
      cancelled = true
      observer?.disconnect()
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

  React.useEffect(() => {
    const art = artRef.current
    if (!art || art.isDestroy || !ready) return
    if (!art.controls[TOC_CONTROL]) {
      art.controls.add(tocControlOption(
        tocLabelRef.current,
        () => { onToggleTocRef.current?.() },
        tocOpenRef.current
      ))
    }
    paintTocControl(art.controls[TOC_CONTROL], tocOpen)
    // Episode rail lives outside the player node; leave fullscreen so it can show.
    if (tocOpen) {
      if (art.fullscreen) art.fullscreen = false
      if (art.fullscreenWeb) art.fullscreenWeb = false
    }
  }, [ready, tocOpen])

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
    onPlayingChangeRef.current?.(false)
  })

  return <div ref={box} className="tdm-media-theater" />
}
