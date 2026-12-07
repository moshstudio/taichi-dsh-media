import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImportError, isMediaKind, type MediaKind } from './import-rule.ts'

export type SearchScope = 'all' | MediaKind
export type FontSize = 'small' | 'medium' | 'large'
export type ReadingBackground = 'default' | 'soft' | 'dark'
export type LineHeight = 'compact' | 'normal' | 'relaxed'
export type ContentWidth = 'narrow' | 'regular' | 'wide'

export interface MediaSettings {
  concurrency: number
  defaultSearchKind: SearchScope
  fontSize: FontSize
  readingBackground: ReadingBackground
  lineHeight: LineHeight
  contentWidth: ContentWidth
  playbackRate: number
  testKeyword: string
}

const FILE = 'settings.json'
const RATES = [0.75, 1, 1.25, 1.5, 2]
const FONTS: FontSize[] = ['small', 'medium', 'large']
const BACKGROUNDS: ReadingBackground[] = ['default', 'soft', 'dark']
const LINE_HEIGHTS: LineHeight[] = ['compact', 'normal', 'relaxed']
const WIDTHS: ContentWidth[] = ['narrow', 'regular', 'wide']

export const DEFAULT_SETTINGS: MediaSettings = {
  concurrency: 4,
  defaultSearchKind: 'all',
  fontSize: 'medium',
  readingBackground: 'default',
  lineHeight: 'normal',
  contentWidth: 'regular',
  playbackRate: 1,
  testKeyword: '测试'
}

export async function readSettings(root: string): Promise<MediaSettings> {
  await mkdir(root, { recursive: true })
  try {
    const raw = await readFile(join(root, FILE), 'utf8')
    return sanitize(JSON.parse(raw))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { ...DEFAULT_SETTINGS }
    if (error instanceof SyntaxError) return { ...DEFAULT_SETTINGS }
    throw error
  }
}

export async function writeSettings(root: string, patch: unknown): Promise<MediaSettings> {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) throw new ImportError('设置格式不正确。')
  const current = await readSettings(root)
  const next = sanitize({ ...current, ...(patch as Record<string, unknown>) })
  await writeFile(join(root, FILE), `${JSON.stringify(next, null, 2)}\n`, 'utf8')
  return next
}

function sanitize(value: unknown): MediaSettings {
  const record = value && typeof value === 'object' ? value as Record<string, unknown> : {}
  const concurrency = Number(record.concurrency)
  const rate = Number(record.playbackRate)
  const scope = record.defaultSearchKind
  const font = record.fontSize
  const background = record.readingBackground
  const lineHeight = record.lineHeight
  const contentWidth = record.contentWidth
  const testKeyword = typeof record.testKeyword === 'string'
    ? record.testKeyword.trim().slice(0, 40)
    : DEFAULT_SETTINGS.testKeyword
  return {
    concurrency: Number.isInteger(concurrency) ? Math.min(8, Math.max(1, concurrency)) : DEFAULT_SETTINGS.concurrency,
    defaultSearchKind: scope === 'all' || isMediaKind(scope) ? scope : DEFAULT_SETTINGS.defaultSearchKind,
    fontSize: FONTS.includes(font as FontSize) ? font as FontSize : DEFAULT_SETTINGS.fontSize,
    readingBackground: BACKGROUNDS.includes(background as ReadingBackground) ? background as ReadingBackground : DEFAULT_SETTINGS.readingBackground,
    lineHeight: LINE_HEIGHTS.includes(lineHeight as LineHeight) ? lineHeight as LineHeight : DEFAULT_SETTINGS.lineHeight,
    contentWidth: WIDTHS.includes(contentWidth as ContentWidth) ? contentWidth as ContentWidth : DEFAULT_SETTINGS.contentWidth,
    playbackRate: RATES.includes(rate) ? rate : DEFAULT_SETTINGS.playbackRate,
    testKeyword: testKeyword || DEFAULT_SETTINGS.testKeyword
  }
}
