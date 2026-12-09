import React from 'react'
import { useActivate } from 'react-activation'
import {
  Button,
  IconTrashOutlineRegular,
  Modal
} from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { dedupeChapters } from '../chapters.ts'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, PrimaryView, ShelfEntry, Shell, Work } from '../types.ts'
import { CATALOG_EMPTY_KEY, KIND_KEY, LIBRARY_PROGRESS_KEY } from '../types.ts'
import { Cover, EmptyState, FadeIn, Fault, FixedTabs, IconButton, SkeletonList, Spinner } from '../ui.tsx'

const MAX_CHAPTER_PAGES = 50

export function LibraryPage({ shell, from }: { shell: Shell, from: PrimaryView }) {
  const { t } = useLocale()
  const [tab, setTab] = React.useState<'favorites' | 'history'>('favorites')
  const [favorites, setFavorites] = React.useState<ShelfEntry[] | null>(null)
  const [history, setHistory] = React.useState<ShelfEntry[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [pendingKey, setPendingKey] = React.useState<string | null>(null)
  const [openingKey, setOpeningKey] = React.useState<string | null>(null)
  const [clearing, setClearing] = React.useState(false)
  const [confirmClear, setConfirmClear] = React.useState(false)

  const reload = React.useCallback(() => {
    let cancelled = false
    api<{ favorites: ShelfEntry[], history: ShelfEntry[] }>('/library')
      .then(body => {
        if (cancelled) return
        setFavorites(body.favorites)
        setHistory(body.history)
      })
      .catch(err => {
        if (!cancelled) {
          setFavorites([])
          setHistory([])
          setError(err instanceof Error ? err.message : String(err))
        }
      })
    return () => { cancelled = true }
  }, [])

  React.useEffect(() => reload(), [reload])
  useActivate(() => { reload() })

  async function openEntry(entry: ShelfEntry) {
    const key = `${entry.sourceId}:${entry.url}`
    if (openingKey) return
    setOpeningKey(key)
    setError(null)
    try {
      const opened = await loadReaderChapters(entry)
      if (opened.chapters.length === 0) {
        throw new Error(t(CATALOG_EMPTY_KEY[entry.kind]))
      }
      shell.openChapter(
        {
          ...entry,
          progressUrl: opened.chapters[opened.index]?.url || entry.progressUrl,
          progressName: opened.chapters[opened.index]?.name || entry.progressName
        },
        opened.chapters,
        opened.index,
        from,
        { chapterPage: opened.chapterPage, hasMore: opened.hasMore }
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setOpeningKey(null)
    }
  }

  async function removeHistory(entry: ShelfEntry) {
    const key = `${entry.sourceId}:${entry.url}`
    setPendingKey(key)
    setError(null)
    try {
      const body = await api<{ favorites: ShelfEntry[], history: ShelfEntry[] }>('/library', {
        method: 'POST',
        body: JSON.stringify({ action: 'remove-history', sourceId: entry.sourceId, url: entry.url })
      })
      setFavorites(body.favorites)
      setHistory(body.history)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setPendingKey(null)
    }
  }

  async function clearHistory() {
    setClearing(true)
    setError(null)
    try {
      const body = await api<{ favorites: ShelfEntry[], history: ShelfEntry[] }>('/library', {
        method: 'POST',
        body: JSON.stringify({ action: 'clear-history' })
      })
      setFavorites(body.favorites)
      setHistory(body.history)
      setConfirmClear(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setClearing(false)
    }
  }

  const rows = tab === 'favorites' ? favorites : history

  return (
    <section className="tdm-page">
      <div className="tdm-toolbar-row">
        <FixedTabs
          id="tdm-library-tab"
          label={t('libraryTabs')}
          value={tab}
          onChange={setTab}
          size="sm"
          className="tdm-fixed-tabs--compact"
          options={[
            { value: 'favorites', label: t('libraryFavorites') },
            { value: 'history', label: t('libraryHistory') }
          ]}
        />
        {tab === 'history' && (history?.length || 0) > 0 ? (
          <IconButton
            variant="outline"
            label={t('libraryClearHistory')}
            busy={clearing}
            icon={<IconTrashOutlineRegular size={14} />}
            onClick={() => setConfirmClear(true)}
          />
        ) : null}
      </div>

      {error ? <Fault>{error}</Fault> : null}

      <div id={`tdm-library-tab-${tab}-panel`} role="tabpanel" aria-labelledby={`tdm-library-tab-${tab}`}>
        {rows === null ? <SkeletonList rows={5} /> : rows.length === 0 ? (
          <EmptyState
            title={tab === 'favorites' ? t('libraryEmptyFavorites') : t('libraryEmptyHistory')}
            icon={tab === 'favorites' ? 'archive' : 'search'}
            action={(
              <Button variant="primary" size="sm" onClick={() => shell.go('search')}>
                {t('goSearch')}
              </Button>
            )}
          />
        ) : (
          <FadeIn>
            <ul className="tdm-row-list">
              {rows.map(entry => {
                const key = `${entry.sourceId}:${entry.url}`
                const rowBusy = pendingKey === key
                const opening = openingKey === key
                return (
                  <li key={key}>
                    <div className="tdm-row tdm-row--action">
                      <button
                        type="button"
                        className="tdm-row__hit"
                        disabled={Boolean(openingKey)}
                        aria-busy={opening || undefined}
                        onClick={() => void openEntry(entry)}
                      >
                        <Cover src={entry.cover} title={entry.name} width={56} height={76} />
                        <span className="tdm-row__body">
                          <span className="tdm-row__title">{entry.name}</span>
                          <span className="tdm-row__meta">
                            {t(KIND_KEY[entry.kind])} · {entry.sourceName || t('libraryUnknownSource')}
                            {entry.progressName ? ` · ${t(LIBRARY_PROGRESS_KEY[entry.kind], { name: entry.progressName })}` : ''}
                          </span>
                          <span className="tdm-dimmed">{formatWhen(entry.openedAt, t)}</span>
                        </span>
                        {opening ? <Spinner size={16} label={t('loading')} /> : null}
                      </button>
                      {tab === 'history' ? (
                        <div className="tdm-row__actions">
                          <IconButton
                            variant="ghost"
                            label={t('libraryDeleteHistory')}
                            busy={rowBusy}
                            icon={<IconTrashOutlineRegular size={14} />}
                            onClick={() => void removeHistory(entry)}
                          />
                        </div>
                      ) : null}
                    </div>
                  </li>
                )
              })}
            </ul>
          </FadeIn>
        )}
      </div>

      <Modal
        open={confirmClear}
        onClose={() => { if (!clearing) setConfirmClear(false) }}
        title={t('libraryClearTitle')}
        closeLabel={t('close')}
        tone="warning"
        description={t('libraryClearDescription')}
        footer={(
          <>
            <Button variant="ghost" disabled={clearing} onClick={() => setConfirmClear(false)}>{t('cancel')}</Button>
            <Button
              variant="primary"
              disabled={clearing}
              icon={clearing ? <Spinner size={14} /> : undefined}
              onClick={() => void clearHistory()}
            >
              {t('libraryClearConfirm')}
            </Button>
          </>
        )}
      />
    </section>
  )
}

async function loadReaderChapters(work: Work): Promise<{
  chapters: Chapter[]
  index: number
  chapterPage: number
  hasMore: boolean
}> {
  let page = 1
  let chapters: Chapter[] = []
  let hasMore = false
  let index = -1
  const target = work.progressUrl

  for (let guard = 0; guard < MAX_CHAPTER_PAGES; guard += 1) {
    const body = await api<{ chapters: Chapter[], hasMore?: boolean }>('/chapters', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: work.url, page })
    })
    const next = body.chapters || []
    chapters = dedupeChapters([...chapters, ...next])
    hasMore = Boolean(body.hasMore) && next.length > 0
    if (target) {
      index = chapters.findIndex(chapter => chapter.url === target)
      if (index >= 0) break
    }
    if (!target || !hasMore) break
    page += 1
  }

  return {
    chapters,
    index: index >= 0 ? index : 0,
    chapterPage: page,
    hasMore
  }
}

function formatWhen(iso: string, t: (key: string, vars?: Record<string, string | number>) => string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return t('dateAt', {
    month: date.getMonth() + 1,
    day: date.getDate(),
    hour: String(date.getHours()).padStart(2, '0'),
    minute: String(date.getMinutes()).padStart(2, '0')
  })
}
