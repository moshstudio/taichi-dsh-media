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

export async function proxyMedia(root: string, sourceId: string, target: string, range: string | null): Promise<Response> {
  if (!sourceId || !target) throw new ImportError('缺少媒体地址。')
  const { summary, rule } = await readStoredRule(root, sourceId)
  if (!summary.enabled) throw new ImportError('这个源已停用。')
  const headers = headersFromRule(rule, summary.host)
  if (range) headers.range = range
  let current = await publicUrl(target)
  for (let hop = 0; hop < HOP_LIMIT; hop += 1) {
    const response = await fetch(current, { headers, redirect: 'manual' })
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location')
      if (!location) throw new ImportError('媒体地址跳转无效。')
      current = await publicUrl(new URL(location, current).href)
      continue
    }
    const outbound = new Headers()
    for (const name of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
      const value = response.headers.get(name)
      if (value) outbound.set(name, value)
    }
    outbound.set('cache-control', 'private, max-age=300')
    return new Response(response.body, { status: response.status, headers: outbound })
  }
  throw new ImportError('媒体地址跳转过多。')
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
