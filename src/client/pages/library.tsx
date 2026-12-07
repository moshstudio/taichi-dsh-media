import React from 'react'
import {
  Button,
  IconPlayOutlineRegular,
  IconTrashOutlineRegular,
  Modal
} from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { PrimaryView, ShelfEntry, Shell } from '../types.ts'
import { KIND_KEY } from '../types.ts'
import { Cover, EmptyState, FadeIn, Fault, FixedTabs, IconButton, SkeletonList, Spinner } from '../ui.tsx'

export function LibraryPage({ shell, from, active = true }: { shell: Shell, from: PrimaryView, active?: boolean }) {
  const { t } = useLocale()
  const [tab, setTab] = React.useState<'favorites' | 'history'>('favorites')
  const [favorites, setFavorites] = React.useState<ShelfEntry[] | null>(null)
  const [history, setHistory] = React.useState<ShelfEntry[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [pendingKey, setPendingKey] = React.useState<string | null>(null)
  const [clearing, setClearing] = React.useState(false)
  const [confirmClear, setConfirmClear] = React.useState(false)

  React.useEffect(() => {
    if (!active) return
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
  }, [active])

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
                return (
                  <li key={key}>
                    <div className="tdm-row tdm-row--static">
                      <Cover src={entry.cover} title={entry.name} width={56} height={76} />
                      <div className="tdm-row__body">
                        <div className="tdm-row__title">{entry.name}</div>
                        <div className="tdm-row__meta">
                          {t(KIND_KEY[entry.kind])} · {entry.sourceName || t('libraryUnknownSource')}
                          {entry.progressName ? ` · ${t('libraryProgress', { name: entry.progressName })}` : ''}
                        </div>
                        <div className="tdm-dimmed">{formatWhen(entry.openedAt, t)}</div>
                      </div>
                      <div className="tdm-row__actions">
                        <IconButton
                          variant="primary"
                          label={entry.progressUrl ? t('resume') : t('open')}
                          icon={<IconPlayOutlineRegular size={14} />}
                          onClick={() => shell.openWork(entry, from, Boolean(entry.progressUrl))}
                        />
                        {tab === 'history' ? (
                          <IconButton
                            variant="ghost"
                            label={t('libraryDeleteHistory')}
                            busy={rowBusy}
                            icon={<IconTrashOutlineRegular size={14} />}
                            onClick={() => void removeHistory(entry)}
                          />
                        ) : null}
                      </div>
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
