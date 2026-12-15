import React from 'react'
import { useActivate } from 'react-activation'
import {
  Button,
  IconTrashOutlineRegular,
  Input,
  Modal
} from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale, type Translate } from '../locale-context.tsx'
import { publishFavorite } from '../session-cache.ts'
import type { MediaKind, PrimaryView, ShelfEntry, Shell } from '../types.ts'
import { CATALOG_RESUME_MARKER_KEY, KIND_KEY, LIBRARY_PROGRESS_KEY } from '../types.ts'
import { Cover, EmptyState, FadeIn, Fault, FixedTabs, IconButton, ScrollTabs, Spinner } from '../ui.tsx'

type LibraryTab = 'favorites' | 'history'
type LibraryKind = 'all' | MediaKind
type HistoryGroup = 'today' | 'yesterday' | 'earlier'

const KINDS: MediaKind[] = ['novel', 'manga', 'video', 'audio']
const HISTORY_GROUPS: HistoryGroup[] = ['today', 'yesterday', 'earlier']

const GROUP_KEY: Record<HistoryGroup, string> = {
  today: 'libraryGroupToday',
  yesterday: 'libraryGroupYesterday',
  earlier: 'libraryGroupEarlier'
}

export function LibraryPage({ shell, from }: { shell: Shell, from: PrimaryView }) {
  const { t } = useLocale()
  const [tab, setTab] = React.useState<LibraryTab>('favorites')
  const [favorites, setFavorites] = React.useState<ShelfEntry[] | null>(null)
  const [history, setHistory] = React.useState<ShelfEntry[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [pendingKey, setPendingKey] = React.useState<string | null>(null)
  const [clearing, setClearing] = React.useState(false)
  const [confirmClear, setConfirmClear] = React.useState(false)
  const [dropEntry, setDropEntry] = React.useState<ShelfEntry | null>(null)
  const [dropping, setDropping] = React.useState(false)
  const [kind, setKind] = React.useState<LibraryKind>('all')
  const [query, setQuery] = React.useState('')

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

  function openEntry(entry: ShelfEntry) {
    shell.openWork(entry, from, Boolean(entry.progressUrl))
  }

  async function removeHistory(entry: ShelfEntry) {
    const key = entryId(entry)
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

  async function unfavorite(entry: ShelfEntry) {
    const key = entryId(entry)
    setDropping(true)
    setPendingKey(key)
    setError(null)
    try {
      const body = await api<{ favorites: ShelfEntry[], history: ShelfEntry[] }>('/library', {
        method: 'POST',
        body: JSON.stringify({ action: 'unfavorite', sourceId: entry.sourceId, url: entry.url })
      })
      setFavorites(body.favorites)
      setHistory(body.history)
      publishFavorite(entry.sourceId, entry.url, false)
      setDropEntry(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setDropping(false)
      setPendingKey(null)
    }
  }

  const source = tab === 'favorites' ? favorites : history
  const needle = query.trim().toLowerCase()
  const rows = source?.filter(entry => matchesEntry(entry, kind, needle)) ?? null
  const continueId = (history ?? []).find(entry => entry.progressUrl)
  const continueKey = continueId ? entryId(continueId) : ''
  const grouped = tab === 'history' && rows
    ? HISTORY_GROUPS.map(id => ({
      id,
      label: t(GROUP_KEY[id]),
      items: rows.filter(entry => historyGroup(entry.openedAt) === id)
    })).filter(group => group.items.length > 0)
    : []

  function clearFilters() {
    setKind('all')
    setQuery('')
  }

  const kindOptions = [
    { value: 'all' as const, label: t('kindAll') },
    ...KINDS.map(value => ({ value, label: t(KIND_KEY[value]) }))
  ]

  return (
    <section className="tdm-page">
      <div className="tdm-library-grid tdm-library-head">
        <div className="tdm-library-head__tabs">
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
        </div>
        {tab === 'history' && (history?.length || 0) > 0 ? (
          <div className="tdm-library-head__action">
            <IconButton
              variant="outline"
              label={t('libraryClearHistory')}
              busy={clearing}
              icon={<IconTrashOutlineRegular size={14} />}
              onClick={() => setConfirmClear(true)}
            />
          </div>
        ) : null}
      </div>

      <div className="tdm-library-tools">
        <ScrollTabs
          id="tdm-library-kind"
          label={t('libraryKind')}
          level="secondary"
          value={kind}
          onChange={setKind}
          options={kindOptions}
        />
        <Input
          className="tdm-grow"
          aria-label={t('librarySearch')}
          placeholder={t('librarySearchPlaceholder')}
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
      </div>

      {error ? <Fault>{error}</Fault> : null}

      <div id={`tdm-library-tab-${tab}-panel`} role="tabpanel" aria-labelledby={`tdm-library-tab-${tab}`}>
        {source === null || rows === null ? <LibrarySkeleton /> : source.length === 0 ? (
          <EmptyState
            title={tab === 'favorites' ? t('libraryEmptyFavorites') : t('libraryEmptyHistory')}
            icon={tab === 'favorites' ? 'archive' : 'search'}
            action={(
              <Button variant="primary" size="sm" onClick={() => shell.go('search')}>
                {t('goSearch')}
              </Button>
            )}
          />
        ) : rows.length === 0 ? (
          <EmptyState
            title={t('libraryFilterEmpty')}
            icon="search"
            action={(
              <Button variant="outline" size="sm" onClick={clearFilters}>
                {t('libraryClearFilter')}
              </Button>
            )}
          />
        ) : tab === 'history' ? (
          <FadeIn>
            <div className="tdm-library-groups">
              {grouped.map(group => (
                <section key={group.id} className="tdm-library-group">
                  <div className="tdm-library-grid">
                    <h2 className="tdm-section-title tdm-library-group__title">{group.label}</h2>
                  </div>
                  <ShelfList
                    entries={group.items}
                    tab={tab}
                    showKind={kind === 'all'}
                    continueKey={continueKey}
                    pendingKey={pendingKey}
                    t={t}
                    onOpen={openEntry}
                    onRemove={entry => void removeHistory(entry)}
                    onUnfavorite={setDropEntry}
                  />
                </section>
              ))}
            </div>
          </FadeIn>
        ) : (
          <FadeIn>
            <ShelfList
              entries={rows}
              tab={tab}
              showKind={kind === 'all'}
              continueKey=""
              pendingKey={pendingKey}
              t={t}
              onOpen={openEntry}
              onRemove={entry => void removeHistory(entry)}
              onUnfavorite={setDropEntry}
            />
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

      <Modal
        open={dropEntry !== null}
        onClose={() => { if (!dropping) setDropEntry(null) }}
        title={t('libraryUnfavoriteTitle')}
        closeLabel={t('close')}
        tone="warning"
        description={dropEntry ? t('libraryUnfavoriteDescription', { name: dropEntry.name }) : ''}
        footer={(
          <>
            <Button variant="ghost" disabled={dropping} onClick={() => setDropEntry(null)}>{t('cancel')}</Button>
            <Button
              variant="primary"
              disabled={dropping || !dropEntry}
              icon={dropping ? <Spinner size={14} /> : undefined}
              onClick={() => { if (dropEntry) void unfavorite(dropEntry) }}
            >
              {t('libraryUnfavoriteConfirm')}
            </Button>
          </>
        )}
      />
    </section>
  )
}

function ShelfList({
  entries,
  tab,
  showKind,
  continueKey,
  pendingKey,
  t,
  onOpen,
  onRemove,
  onUnfavorite
}: {
  entries: ShelfEntry[]
  tab: LibraryTab
  showKind: boolean
  continueKey: string
  pendingKey: string | null
  t: Translate
  onOpen: (entry: ShelfEntry) => void
  onRemove: (entry: ShelfEntry) => void
  onUnfavorite: (entry: ShelfEntry) => void
}) {
  return (
    <ul className="tdm-library-list">
      {entries.map(entry => {
        const key = entryId(entry)
        const rowBusy = pendingKey === key
        const cover = coverBox(entry.kind)
        const continuing = tab === 'history' && key === continueKey && Boolean(entry.progressName)
        const sourceLabel = entry.sourceName || t('libraryUnknownSource')
        const detail = entry.progressName
          ? (continuing
            ? `${t(CATALOG_RESUME_MARKER_KEY[entry.kind])} ${entry.progressName}`
            : t(LIBRARY_PROGRESS_KEY[entry.kind], { name: entry.progressName }))
          : (entry.author ? `${entry.author} · ${sourceLabel}` : sourceLabel)
        return (
          <li key={key} className="tdm-library-row">
            <button
              type="button"
              className="tdm-library-row__hit"
              onClick={() => onOpen(entry)}
            >
              <span className="tdm-library-cover">
                <Cover
                  src={entry.cover}
                  title={entry.name}
                  width={cover.width}
                  height={cover.height}
                  className={cover.className}
                />
              </span>
              <span className="tdm-library-copy">
                <span className="tdm-row__title">{entry.name}</span>
                <span className="tdm-row__sub">
                  {showKind ? <span className="tdm-kind-chip">{t(KIND_KEY[entry.kind])}</span> : null}
                  <span className={entry.progressName ? 'tdm-row__sub-text tdm-row__sub-text--progress' : 'tdm-row__sub-text'}>
                    {detail}
                  </span>
                </span>
              </span>
              <span className="tdm-library-time">{formatWhen(entry.openedAt, t)}</span>
            </button>
            <div className="tdm-library-row__action">
              {tab === 'favorites' ? (
                <IconButton
                  variant="ghost"
                  label={t('libraryUnfavorite')}
                  busy={rowBusy}
                  icon={<ShelfStar />}
                  onClick={() => onUnfavorite(entry)}
                />
              ) : (
                <IconButton
                  variant="ghost"
                  label={t('libraryDeleteHistory')}
                  busy={rowBusy}
                  icon={<IconTrashOutlineRegular size={14} />}
                  onClick={() => onRemove(entry)}
                />
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function coverBox(kind: MediaKind): { width: number, height: number, className: string } {
  if (kind === 'video') return { width: 48, height: 27, className: 'tdm-cover--video' }
  if (kind === 'audio') return { width: 40, height: 40, className: 'tdm-cover--audio' }
  return { width: 36, height: 48, className: 'tdm-cover--book' }
}

function LibrarySkeleton() {
  return (
    <div className="tdm-library-skeleton" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="tdm-library-grid tdm-library-skeleton__row">
          <div className="tdm-skeleton-block tdm-library-skeleton__cover" />
          <div className="tdm-skeleton-lines">
            <div className="tdm-skeleton-block tdm-skeleton-block--line" style={{ width: '62%' }} />
            <div className="tdm-skeleton-block tdm-skeleton-block--line" style={{ width: '40%' }} />
          </div>
          <div className="tdm-skeleton-block tdm-skeleton-block--line tdm-library-skeleton__time" />
          <div />
        </div>
      ))}
    </div>
  )
}

function ShelfStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3.2 14.7 8.7l6 .9-4.4 4.2 1 6-5.3-2.8L6.7 19.8l1-6L3.3 9.6l6-.9L12 3.2z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function entryId(entry: ShelfEntry) {
  return `${entry.sourceId}:${entry.url}`
}

function matchesEntry(entry: ShelfEntry, kind: LibraryKind, needle: string) {
  if (kind !== 'all' && entry.kind !== kind) return false
  if (!needle) return true
  return [entry.name, entry.author, entry.sourceName, entry.progressName]
    .join('\n')
    .toLowerCase()
    .includes(needle)
}

function historyGroup(iso: string): HistoryGroup {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'earlier'
  const offset = dayOffset(date, new Date())
  if (offset <= 0) return 'today'
  if (offset === 1) return 'yesterday'
  return 'earlier'
}

function dayOffset(date: Date, now: Date) {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((today - day) / 86400000)
}

function formatWhen(iso: string, t: Translate) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const vars = {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    hour: String(date.getHours()).padStart(2, '0'),
    minute: String(date.getMinutes()).padStart(2, '0')
  }
  const offset = dayOffset(date, new Date())
  if (offset <= 0) return t('libraryWhenToday', vars)
  if (offset === 1) return t('libraryWhenYesterday', vars)
  if (date.getFullYear() === new Date().getFullYear()) return t('libraryWhenDate', vars)
  return t('libraryWhenYear', vars)
}
