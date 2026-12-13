import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import { ImportError } from './import-rule.ts'
import { readStoredRule } from './sources.ts'

const HOP_LIMIT = 4
const DEFAULT_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

export function mediaPath(sourceId: string, url: string) {
  return `/api/taichi-dsh-media/media?sourceId=${encodeURIComponent(sourceId)}&url=${encodeURIComponent(url)}`
}

export function exposeImage(sourceId: string, host: string, url: string) {
  const absolute = absoluteUrl(url, host)
  if (!/^https?:\/\//i.test(absolute)) return absolute
  return mediaPath(sourceId, absolute)
}

const URI_ATTR = /URI="([^"]*)"/gi

export function rewritePlaylist(text: string, playlistUrl: string, sourceId: string) {
  return text.split(/\r?\n/).map(line => rewritePlaylistLine(line, playlistUrl, sourceId)).join('\n')
}

export async function proxyMedia(root: string, sourceId: string, target: string, range: string | null): Promise<Response> {
  if (!sourceId || !target) throw new ImportError('缺少媒体地址。')
  const { summary, rule } = await readStoredRule(root, sourceId)
  if (!summary.enabled) throw new ImportError('这个源已停用。')
  const baseHeaders = headersFromRule(rule, summary.host)
  let current = await publicUrl(target)
  for (let hop = 0; hop < HOP_LIMIT; hop += 1) {
    const headers = { ...baseHeaders }
    if (range && !isPlaylistUrl(current.href)) headers.range = range
    const response = await fetch(current, { headers, redirect: 'manual' })
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location')
      if (!location) throw new ImportError('媒体地址跳转无效。')
      current = await publicUrl(new URL(location, current).href)
      continue
    }
    if (await shouldRewritePlaylist(current.href, response)) {
      if (response.status === 206) {
        await response.body?.cancel()
        const again = await fetch(current, { headers: { ...baseHeaders }, redirect: 'manual' })
        if (again.status >= 300 && again.status < 400) {
          const location = again.headers.get('location')
          if (!location) throw new ImportError('媒体地址跳转无效。')
          current = await publicUrl(new URL(location, current).href)
          continue
        }
        return playlistResponse(again, current.href, sourceId)
      }
      return playlistResponse(response, current.href, sourceId)
    }
    return mediaResponse(response, range)
  }
  throw new ImportError('媒体地址跳转过多。')
}

function rewritePlaylistLine(line: string, playlistUrl: string, sourceId: string) {
  const trimmed = line.trim()
  if (!trimmed) return line
  if (trimmed.startsWith('#')) {
    if (!/URI="/i.test(trimmed)) return line
    return line.replace(URI_ATTR, (full, uri: string) => {
      const next = proxyPlaylistUri(uri, playlistUrl, sourceId)
      return next ? `URI="${next}"` : full
    })
  }
  return proxyPlaylistUri(trimmed, playlistUrl, sourceId) || line
}

function proxyPlaylistUri(raw: string, playlistUrl: string, sourceId: string) {
  const value = raw.trim()
  if (!value || /^(data:|blob:)/i.test(value)) return ''
  if (isMediaProxy(value)) return value
  let absolute = ''
  try {
    absolute = new URL(value, playlistUrl).href
  } catch {
    return ''
  }
  if (!/^https?:\/\//i.test(absolute) || isMediaProxy(absolute)) return absolute
  return mediaPath(sourceId, absolute)
}

function isMediaProxy(url: string) {
  if (url.startsWith('/api/taichi-dsh-media/media?')) return true
  try {
    return new URL(url, 'http://local.invalid').pathname === '/api/taichi-dsh-media/media'
  } catch {
    return false
  }
}

function isPlaylistUrl(url: string) {
  return /\.m3u8(?:$|[?#])/i.test(url)
}

function isPlaylistType(type: string) {
  return /mpegurl/i.test(type)
}

async function shouldRewritePlaylist(url: string, response: Response) {
  const type = response.headers.get('content-type') || ''
  if (isPlaylistUrl(url) || isPlaylistType(type)) return true
  if (!response.ok || !response.body) return false
  if (type && !/^text\/plain\b/i.test(type)) return false
  const lengthHeader = response.headers.get('content-length')
  if (!lengthHeader) return false
  const length = Number(lengthHeader)
  if (!Number.isFinite(length) || length <= 0 || length > 1_000_000) return false
  const head = await response.clone().text()
  return head.trimStart().startsWith('#EXTM3U')
}

function mediaResponse(response: Response, range: string | null) {
  const outbound = new Headers()
  for (const name of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
    const value = response.headers.get(name)
    if (value) outbound.set(name, value)
  }
  outbound.set('cache-control', 'private, no-store')
  outbound.set('vary', 'Range')
  const lengthHeader = response.headers.get('content-length')
  const total = lengthHeader == null || lengthHeader === '' ? Number.NaN : Number(lengthHeader)
  const canSlice = range && response.status === 200 && Number.isFinite(total) && total > 0 && response.body
  if (canSlice) {
    const span = parseByteRange(range, total)
    if (span === 'invalid') {
      outbound.set('content-range', `bytes */${total}`)
      outbound.delete('content-length')
      outbound.set('accept-ranges', 'bytes')
      return new Response(null, { status: 416, headers: outbound })
    }
    if (span) {
      const length = span.end - span.start + 1
      outbound.set('content-range', `bytes ${span.start}-${span.end}/${total}`)
      outbound.set('content-length', String(length))
      outbound.set('accept-ranges', 'bytes')
      return new Response(sliceBody(response.body, span.start, length), { status: 206, headers: outbound })
    }
  }
  // Only advertise Accept-Ranges when the browser can actually seek by bytes.
  if (response.status === 206 || (Number.isFinite(total) && total > 0) || outbound.has('content-range')) {
    if (!outbound.has('accept-ranges')) outbound.set('accept-ranges', 'bytes')
  } else {
    outbound.delete('accept-ranges')
  }
  return new Response(response.body, { status: response.status, headers: outbound })
}

function parseByteRange(header: string, size: number): { start: number, end: number } | 'invalid' | null {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim())
  if (!match || (!match[1] && !match[2])) return null
  const sizeEnd = Math.max(0, size - 1)
  let start = match[1] ? Number(match[1]) : Number.NaN
  let end = match[2] ? Number(match[2]) : Number.NaN
  if (!Number.isFinite(start)) {
    if (!Number.isFinite(end) || end <= 0) return 'invalid'
    start = Math.max(0, size - end)
    end = sizeEnd
  } else if (!Number.isFinite(end) || end > sizeEnd) {
    end = sizeEnd
  }
  if (start > sizeEnd || end < start) return 'invalid'
  return { start, end }
}

function sliceBody(body: ReadableStream<Uint8Array>, start: number, length: number) {
  const reader = body.getReader()
  let skipped = 0
  let sent = 0
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (sent < length) {
        const { done, value } = await reader.read()
        if (done || !value) {
          controller.close()
          return
        }
        let chunk = value
        if (skipped < start) {
          const need = start - skipped
          if (chunk.byteLength <= need) {
            skipped += chunk.byteLength
            continue
          }
          chunk = chunk.subarray(need)
          skipped = start
        }
        const remain = length - sent
        if (chunk.byteLength > remain) chunk = chunk.subarray(0, remain)
        sent += chunk.byteLength
        controller.enqueue(chunk)
        if (sent >= length) {
          controller.close()
          await reader.cancel()
          return
        }
      }
    },
    cancel() {
      return reader.cancel()
    }
  })
}

function playlistResponse(response: Response, playlistUrl: string, sourceId: string) {
  return response.text().then(text => {
    const outbound = new Headers()
    outbound.set('content-type', 'application/vnd.apple.mpegurl; charset=utf-8')
    outbound.set('cache-control', 'private, max-age=60')
    const status = response.status >= 400 ? response.status : 200
    return new Response(rewritePlaylist(text, playlistUrl, sourceId), { status, headers: outbound })
  })
}

export function absoluteUrl(value: string, host: string) {
  if (!value) return ''
  if (/^(https?:|data:|blob:)/i.test(value)) return value
  if (value.startsWith('//')) return `https:${value}`
  if (!host) return value
  try {
    return new URL(value, host.endsWith('/') ? host : `${host}/`).href
  } catch {
    return value
  }
}

async function publicUrl(raw: string) {
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    throw new ImportError('媒体地址无效。')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new ImportError('只支持 http 或 https 媒体。')
  const host = url.hostname.replace(/^\[|\]$/g, '')
  if (isBlockedHost(host)) throw new ImportError('不能访问这个地址。')
  if (isIP(host)) return url
  let records: Array<{ address: string }>
  try {
    records = await lookup(host, { all: true })
  } catch {
    throw new ImportError('无法解析媒体地址。')
  }
  if (records.length === 0 || records.some(record => isBlockedHost(record.address))) {
    throw new ImportError('不能访问这个地址。')
  }
  return url
}

function isBlockedHost(host: string) {
  const name = host.toLowerCase()
  if (name === 'localhost' || name.endsWith('.localhost')) return true
  if (name.startsWith('::ffff:')) return isBlockedHost(name.slice('::ffff:'.length))
  const kind = isIP(name)
  if (kind === 4) {
    const [a, b] = name.split('.').map(Number)
    if (a === 0 || a === 10 || a === 127) return true
    if (a === 169 && b === 254) return true
    if (a === 172 && b >= 16 && b <= 31) return true
    if (a === 192 && b === 168) return true
    if (a === 100 && b >= 64 && b <= 127) return true
    return false
  }
  if (kind === 6) {
    if (name === '::1' || name === '::') return true
    if (name.startsWith('fe80:') || name.startsWith('fc') || name.startsWith('fd')) return true
  }
  return false
}

function headersFromRule(rule: Record<string, unknown>, host: string) {
  const headers: Record<string, string> = {}
  const raw = typeof rule.userAgent === 'string' ? rule.userAgent.trim() : ''
  if (raw.startsWith('{')) {
    try {
      const parsed = JSON.parse(raw) as unknown
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        for (const [key, value] of Object.entries(parsed)) {
          if (typeof value === 'string' && key.trim()) headers[key] = value
        }
      }
    } catch {
      headers['user-agent'] = raw
    }
  } else if (raw) {
    headers['user-agent'] = raw
  }
  if (!headerValue(headers, 'user-agent')) headers['user-agent'] = DEFAULT_AGENT
  if (!headerValue(headers, 'referer') && host) headers.referer = host
  return headers
}

function headerValue(headers: Record<string, string>, name: string) {
  const target = name.toLowerCase()
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target && value) return value
  }
  return ''
}
