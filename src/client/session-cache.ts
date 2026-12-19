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

type FavoriteListener = (sourceId: string, url: string, favorite: boolean) => void

const favoriteListeners = new Set<FavoriteListener>()

export function subscribeFavorite(listener: FavoriteListener): () => void {
  favoriteListeners.add(listener)
  return () => { favoriteListeners.delete(listener) }
}

/** Tell open catalog and player views, and any cached catalog snapshot, that a favorite changed. */
export function publishFavorite(sourceId: string, url: string, favorite: boolean, notify = true): void {
  const key = workKey(sourceId, url)
  const current = catalogs.get(key)
  if (current && current.favorite !== favorite) {
    catalogs.set(key, { ...current, favorite })
  }
  if (!notify) return
  favoriteListeners.forEach(listener => listener(sourceId, url, favorite))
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

/** Drop in-memory catalogs, progress, and favorite listeners when the client plugin unloads. */
export function clearSessionCache(): void {
  catalogs.clear()
  novelProgress.clear()
  mangaProgress.clear()
  mediaProgress.clear()
  favoriteListeners.clear()
}
