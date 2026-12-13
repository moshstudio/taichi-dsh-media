import React from 'react'
import { useActivate } from 'react-activation'
import { api } from './api.ts'
import { publishFavorite, readCatalogSnapshot, subscribeFavorite } from './session-cache.ts'
import type { Work } from './types.ts'

export function useWorkFavorite(work: Work) {
  const [favorite, setFavorite] = React.useState(
    () => readCatalogSnapshot(work.sourceId, work.url)?.favorite ?? false
  )
  const [error, setError] = React.useState<string | null>(null)
  const epoch = React.useRef(0)
  const pending = React.useRef(false)

  const refresh = React.useCallback(() => {
    const ticket = epoch.current
    let cancelled = false
    api<{ favorites: Work[] }>('/library')
      .then(body => {
        if (cancelled || ticket !== epoch.current || pending.current) return
        const next = (body.favorites || []).some(item => item.sourceId === work.sourceId && item.url === work.url)
        setFavorite(next)
        publishFavorite(work.sourceId, work.url, next, false)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [work.sourceId, work.url])

  React.useEffect(() => refresh(), [refresh])
  useActivate(() => { refresh() })

  React.useEffect(() => subscribeFavorite((sourceId, url, next) => {
    if (sourceId !== work.sourceId || url !== work.url) return
    epoch.current += 1
    setFavorite(next)
    setError(null)
  }), [work.sourceId, work.url])

  const toggleFavorite = React.useCallback(async (entry?: Work) => {
    if (pending.current) return
    pending.current = true
    const ticket = ++epoch.current
    const next = !favorite
    setError(null)
    setFavorite(next)
    try {
      if (next) {
        await api('/library', {
          method: 'POST',
          body: JSON.stringify({ action: 'favorite', entry: entry ?? work })
        })
      } else {
        await api('/library', {
          method: 'POST',
          body: JSON.stringify({ action: 'unfavorite', sourceId: work.sourceId, url: work.url })
        })
      }
      if (ticket !== epoch.current) return
      publishFavorite(work.sourceId, work.url, next)
    } catch (err) {
      if (ticket !== epoch.current) return
      setFavorite(!next)
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      pending.current = false
    }
  }, [favorite, work])

  return { favorite, error, toggleFavorite }
}
