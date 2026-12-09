import type { Chapter } from './types.ts'

export function dedupeChapters(chapters: Chapter[]) {
  const seen = new Set<string>()
  return chapters.filter(chapter => {
    if (seen.has(chapter.url)) return false
    seen.add(chapter.url)
    return true
  })
}
