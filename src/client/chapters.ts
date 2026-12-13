import type { Chapter } from './types.ts'

export function distinctRoads(chapters: Chapter[]) {
  const names: string[] = []
  for (const chapter of chapters) {
    const name = chapter.road?.trim() || ''
    if (!name || names.includes(name)) continue
    names.push(name)
  }
  return names
}

export function roadSlice(chapters: Chapter[], road: string) {
  return chapters
    .map((chapter, index) => ({ chapter, index }))
    .filter(item => (item.chapter.road || '') === road)
}

export function roadOrdinal(chapters: Chapter[], index: number) {
  const road = chapters[index]?.road || ''
  let count = 0
  for (let cursor = 0; cursor <= index; cursor++) {
    if ((chapters[cursor]?.road || '') === road) count += 1
  }
  return count
}

export function dedupeChapters(chapters: Chapter[]) {
  const seen = new Set<string>()
  return chapters.filter(chapter => {
    if (seen.has(chapter.url)) return false
    seen.add(chapter.url)
    return true
  })
}
