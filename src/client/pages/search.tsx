import React from 'react'
import {
  Button,
  IconSearchOutlineRegular,
  Input
} from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { MediaKind, PrimaryView, SearchHit, SearchScope, Shell } from '../types.ts'
import { KIND_KEY, workFromHit } from '../types.ts'
import { Cover, EmptyState, FadeIn, Fault, FixedTabs, IconButton, SkeletonList, Spinner, StateView } from '../ui.tsx'

const SCOPES: SearchScope[] = ['all', 'novel', 'manga', 'video', 'audio']
const ORDER: MediaKind[] = ['novel', 'manga', 'video', 'audio']

export function SearchPage({ shell, from }: { shell: Shell, from: PrimaryView }) {
  const { t } = useLocale()
  const [keyword, setKeyword] = React.useState('')
  const [scope, setScope] = React.useState<SearchScope>(shell.settings.defaultSearchKind)
  const [groups, setGroups] = React.useState<Record<MediaKind, SearchHit[]> | null>(null)
  const [errors, setErrors] = React.useState<Array<{ sourceName: string, message: string }>>([])
  const [page, setPage] = React.useState(1)
  const [hasMore, setHasMore] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function runSearch(nextPage = 1) {
    const text = keyword.trim()
    if (!text) {
      setError(t('searchNeedKeyword'))
      return
    }
    setBusy(true)
    setError(null)
    try {
      const body = await api<{ groups: Record<MediaKind, SearchHit[]>, errors: Array<{ sourceName: string, message: string }>, hasMore?: boolean }>('/search', {
        method: 'POST',
        body: JSON.stringify({ keyword: text, kind: scope === 'all' ? undefined : scope, page: nextPage })
      })
      setGroups(current => nextPage === 1 || !current ? body.groups : mergeGroups(current, body.groups))
      setErrors(current => nextPage === 1 ? (body.errors || []) : [...current, ...(body.errors || [])])
      setHasMore(Boolean(body.hasMore))
      setPage(nextPage)
    } catch (err) {
      if (nextPage === 1) setGroups(null)
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  const visible = scope === 'all' ? ORDER : ORDER.filter(kind => kind === scope)
  const scopeOptions = SCOPES.map(item => ({
    value: item,
    label: item === 'all' ? t('kindAll') : t(KIND_KEY[item])
  }))
  const searching = busy && page === 1
  const resultCount = groups
    ? visible.reduce((total, kind) => total + (groups[kind]?.length || 0), 0)
    : 0

  return (
    <section className="tdm-page">
      <form
        className="tdm-search-form"
        onSubmit={event => { event.preventDefault(); void runSearch(1) }}
      >
        <Input
          className="tdm-grow"
          aria-label={t('searchKeyword')}
          value={keyword}
          onChange={event => setKeyword(event.target.value)}
          placeholder={t('searchPlaceholder')}
          disabled={busy}
          icon={<IconSearchOutlineRegular size={14} />}
        />
        <IconButton
          type="submit"
          variant="primary"
          label={t('searchSubmit')}
          busy={searching}
          disabled={busy}
          icon={<IconSearchOutlineRegular size={14} />}
        />
      </form>

      <FixedTabs
        id="tdm-search-scope"
        label={t('searchScope')}
        value={scope}
        onChange={setScope}
        className="tdm-fixed-tabs--compact"
        options={scopeOptions}
      />

      {error ? <Fault>{error}</Fault> : null}

      {groups === null && !busy ? (
        <EmptyState title={t('searchHint')} icon="search" />
      ) : null}

      {searching ? <SkeletonList rows={4} /> : null}

      {groups && !searching ? (
        <FadeIn>
          {visible.map(kind => {
            const rows = groups[kind] || []
            return (
              <div key={kind} id={`tdm-search-scope-${scope}-panel`} className="tdm-search-group">
                <h2 className="tdm-section-title">
                  {t('searchGroupCount', { kind: t(KIND_KEY[kind]), count: rows.length })}
                </h2>
                {rows.length === 0 ? (
                  <StateView tone="empty" label={t('searchEmptyGroup')} layout="inline" />
                ) : (
                  <ul className="tdm-row-list">
                    {rows.map((hit, index) => (
                      <li key={`${hit.sourceId}-${hit.url}-${index}`}>
                        <button
                          type="button"
                          className="tdm-row"
                          onClick={() => shell.openWork(workFromHit(hit), from)}
                        >
                          <Cover src={hit.cover} title={hit.name} width={48} height={64} />
                          <span className="tdm-row__body">
                            <span className="tdm-row__title">{hit.name}</span>
                            <span className="tdm-row__meta">
                              {[hit.author, hit.sourceName, hit.chapter].filter(Boolean).join(' · ')}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </FadeIn>
      ) : null}

      {errors.length > 0 ? (
        <ul className="tdm-error-list" aria-live="polite">
          {errors.map((item, index) => (
            <li key={`${item.sourceName}-${index}`}>
              {t('searchSourceError', { source: item.sourceName, message: item.message })}
            </li>
          ))}
        </ul>
      ) : null}

      {hasMore ? (
        <Button
          variant="outline"
          disabled={busy}
          aria-busy={busy || undefined}
          icon={busy ? <Spinner size={14} /> : undefined}
          onClick={() => void runSearch(page + 1)}
        >
          {t('searchNextPage')}
        </Button>
      ) : resultCount > 0 && !busy ? (
        <p className="tdm-muted tdm-list-end">{t('listNoMore')}</p>
      ) : null}
    </section>
  )
}

function mergeGroups(current: Record<MediaKind, SearchHit[]>, next: Record<MediaKind, SearchHit[]>) {
  const merged = { ...current }
  for (const kind of ORDER) merged[kind] = [...(current[kind] || []), ...(next?.[kind] || [])]
  return merged
}
