import React from 'react'
import { api } from '../api.ts'
import { dedupeChapters } from '../chapters.ts'
import type { Chapter, PlaybackSession } from '../types.ts'

const MAX_EXTRA_PAGES = 50

/** After entering a reader, keep requesting /chapters until the catalog is complete. */
export function useFillChapters(
  reader: PlaybackSession | null,
  updateRef: React.MutableRefObject<(recipe: (current: PlaybackSession) => PlaybackSession) => void>
) {
  const workKey = reader ? `${reader.work.sourceId}\0${reader.work.url}` : ''
  const shouldFill = Boolean(reader?.hasMore)

  React.useEffect(() => {
    if (!reader || !shouldFill) return

    let cancelled = false
    const sourceId = reader.work.sourceId
    const workUrl = reader.work.url
    let page = reader.chapterPage
    let chapters = reader.chapters
    let hasMore = reader.hasMore

    const publish = (snapshot: Chapter[], snapshotPage: number, snapshotMore: boolean) => {
      updateRef.current(current => {
        if (current.work.sourceId !== sourceId || current.work.url !== workUrl) return current
        const currentUrl = current.chapters[current.index]?.url
        const found = currentUrl ? snapshot.findIndex(chapter => chapter.url === currentUrl) : -1
        return {
          ...current,
          chapters: snapshot,
          index: found >= 0 ? found : current.index,
          chapterPage: snapshotPage,
          hasMore: snapshotMore
        }
      })
    }

    void (async () => {
      let guard = 0
      while (hasMore && !cancelled && guard < MAX_EXTRA_PAGES) {
        guard += 1
        page += 1
        try {
          const body = await api<{ chapters: Chapter[], hasMore?: boolean }>('/chapters', {
            method: 'POST',
            body: JSON.stringify({ sourceId, url: workUrl, page })
          })
          if (cancelled) return
          const next = body.chapters || []
          if (next.length === 0) {
            hasMore = false
          } else {
            chapters = dedupeChapters([...chapters, ...next])
            hasMore = Boolean(body.hasMore)
          }
          publish(chapters, page, hasMore)
        } catch {
          if (!cancelled) publish(chapters, page, false)
          return
        }
      }

      if (!cancelled && hasMore) publish(chapters, page, false)
    })()

    return () => { cancelled = true }
    // Intentionally keyed by work + entry with hasMore; page growth must not restart the loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workKey, shouldFill])
}
