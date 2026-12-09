import type { Chapter } from './types.ts'

export type CatalogSnapshot = {
  chapters: Chapter[] | null
  page: number
  hasMore: boolean
  order: 'asc' | 'desc'
  query: string
  synopsisOpen: boolean
  scrollTop: number
  favorite: boolean
}

export type NovelProgress = {
  scrollTop: number
}

export type MangaProgress = {
  pageIndex: number
}

export type MediaProgress = {
  line: number
  currentTime: number
}

function workKey(sourceId: string, url: string): string {
  return `${sourceId}\0${url}`
}

function chapterKey(sourceId: string, workUrl: string, chapterUrl: string): string {
  return `${sourceId}\0${workUrl}\0${chapterUrl}`
}

const catalogs = new Map<string, CatalogSnapshot>()
const novelProgress = new Map<string, NovelProgress>()
const mangaProgress = new Map<string, MangaProgress>()
const mediaProgress = new Map<string, MediaProgress>()

export function catalogCacheKey(sourceId: string, url: string): string {
  return workKey(sourceId, url)
}

export function readCatalogSnapshot(sourceId: string, url: string): CatalogSnapshot | null {
  return catalogs.get(workKey(sourceId, url)) || null
}

export function writeCatalogSnapshot(sourceId: string, url: string, snapshot: CatalogSnapshot): void {
  catalogs.set(workKey(sourceId, url), snapshot)
}

export function readNovelProgress(sourceId: string, workUrl: string, chapterUrl: string): NovelProgress | null {
  return novelProgress.get(chapterKey(sourceId, workUrl, chapterUrl)) || null
}

export function writeNovelProgress(sourceId: string, workUrl: string, chapterUrl: string, progress: NovelProgress): void {
  if (progress.scrollTop <= 0) {
    novelProgress.delete(chapterKey(sourceId, workUrl, chapterUrl))
    return
  }
  novelProgress.set(chapterKey(sourceId, workUrl, chapterUrl), progress)
}

export function readMangaProgress(sourceId: string, workUrl: string, chapterUrl: string): MangaProgress | null {
  return mangaProgress.get(chapterKey(sourceId, workUrl, chapterUrl)) || null
}

export function writeMangaProgress(sourceId: string, workUrl: string, chapterUrl: string, progress: MangaProgress): void {
  if (progress.pageIndex <= 0) {
    mangaProgress.delete(chapterKey(sourceId, workUrl, chapterUrl))
    return
  }
  mangaProgress.set(chapterKey(sourceId, workUrl, chapterUrl), progress)
}

export function readMediaProgress(sourceId: string, workUrl: string, chapterUrl: string): MediaProgress | null {
  return mediaProgress.get(chapterKey(sourceId, workUrl, chapterUrl)) || null
}

export function writeMediaProgress(sourceId: string, workUrl: string, chapterUrl: string, progress: MediaProgress): void {
  if (progress.line <= 0 && progress.currentTime <= 0) {
    mediaProgress.delete(chapterKey(sourceId, workUrl, chapterUrl))
    return
  }
  mediaProgress.set(chapterKey(sourceId, workUrl, chapterUrl), {
    line: Math.max(0, progress.line),
    currentTime: Math.max(0, progress.currentTime)
  })
}
