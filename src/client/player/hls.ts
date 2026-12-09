import Hls from 'hls.js'
import type Artplayer from 'artplayer'

export function looksLikeHls(url: string): boolean {
  const candidates = [url]
  try {
    const base = url.startsWith('/') ? `http://local.invalid${url}` : url
    const inner = new URL(base).searchParams.get('url')
    if (inner) candidates.push(inner)
  } catch {
    // Keep the raw address when it is not a URL.
  }
  return candidates.some(item =>
    /\.m3u8(?:$|[?#])/i.test(item)
    || /mpegurl/i.test(item)
    || /(?:^|[?&#])(?:type|format|ext)=(?:m3u8|hls)\b/i.test(item)
  )
}

export function destroyHls(host: { hls?: unknown }) {
  const current = host.hls
  host.hls = undefined
  if (current instanceof Hls) current.destroy()
}

export function attachHls(
  video: HTMLVideoElement,
  url: string,
  art: Artplayer,
  onFatal: (message: string) => void
) {
  destroyHls(art)
  if (Hls.isSupported()) {
    const hls = new Hls({ enableWorker: false })
    hls.on(Hls.Events.ERROR, (_event, data) => {
      if (!data.fatal) return
      const message = data.error?.message || data.details || 'HLS'
      destroyHls(art)
      onFatal(message)
    })
    hls.loadSource(url)
    hls.attachMedia(video)
    art.hls = hls
    return
  }
  if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = url
    return
  }
  onFatal('m3u8')
}
