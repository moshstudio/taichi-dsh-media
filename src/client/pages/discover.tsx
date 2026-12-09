import React from 'react'
import { useActivate } from 'react-activation'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { MediaKind, PrimaryView, SearchHit, Shell, SourceItem } from '../types.ts'
import { KIND_KEY, workFromHit } from '../types.ts'
import {
  Cover,
  EmptyState,
  FadeIn,
  Fault,
  ScrollTabs,
  SkeletonGrid,
  Spinner,
  StateView
} from '../ui.tsx'

interface DiscoverGroup {
  name: string
  pairs: Array<{ name: string, value: string }>
}

export function DiscoverPage({ kind, shell, from }: { kind: MediaKind, shell: Shell, from: PrimaryView }) {
  const { t } = useLocale()
  const [sources, setSources] = React.useState<SourceItem[] | null>(null)
  const [sourceId, setSourceId] = React.useState('')
  const [groups, setGroups] = React.useState<DiscoverGroup[]>([])
  const [value, setValue] = React.useState('')
  const [items, setItems] = React.useState<SearchHit[] | null>(null)
  const [page, setPage] = React.useState(1)
  const [hasMore, setHasMore] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)
  const shellRef = React.useRef(shell)
  shellRef.current = shell

  const reloadSources = React.useCallback(() => {
    let cancelled = false
    api<{ sources: SourceItem[] }>('/sources')
      .then(body => {
        if (cancelled) return
        const usable = (body.sources || []).filter(source => source.enabled && source.kind === kind && !source.browserRequired)
        const pending = shellRef.current.pendingDiscoverId
        setSources(usable)
        setSourceId(current => {
          if (pending && usable.some(source => source.id === pending)) return pending
          if (current && usable.some(source => source.id === current)) return current
          return usable[0]?.id || ''
        })
      })
      .catch(err => {
        if (!cancelled) {
          setSources([])
          setError(err instanceof Error ? err.message : String(err))
        }
      })
    return () => { cancelled = true }
  }, [kind])

  React.useEffect(() => reloadSources(), [reloadSources])
  useActivate(() => { reloadSources() })

  React.useEffect(() => {
    if (!sources) return
    const pending = shell.pendingDiscoverId
    if (!pending) return
    if (sources.some(source => source.id === pending)) setSourceId(pending)
    shell.clearPendingDiscover()
  }, [sources, shell])

  React.useEffect(() => {
    if (!sourceId) {
      setGroups([])
      setValue('')
      setItems(null)
      return
    }
    let cancelled = false
    setBusy(true)
    setError(null)
    setValue('')
    setItems(null)
    setPage(1)
    setHasMore(false)
    api<{ groups: DiscoverGroup[] }>('/discover-map', {
      method: 'POST',
      body: JSON.stringify({ sourceId })
    }).then(body => {
      if (cancelled) return
      const next = body.groups || []
      setGroups(next)
      setValue(next[0]?.pairs[0]?.value || '')
      if (next.length === 0) setItems([])
    }).catch(err => {
      if (!cancelled) {
        setGroups([])
        setValue('')
        setItems([])
        setError(err instanceof Error ? err.message : String(err))
      }
    }).finally(() => {
      if (!cancelled) setBusy(false)
    })
    return () => { cancelled = true }
  }, [sourceId])

  React.useEffect(() => {
    if (!sourceId || !value) return
    let cancelled = false
    setBusy(true)
    setError(null)
    if (page === 1) setItems(null)
    api<{ items: SearchHit[], hasMore?: boolean }>('/discover', {
      method: 'POST',
      body: JSON.stringify({ sourceId, value, page })
    }).then(body => {
      if (cancelled) return
      const next = body.items || []
      setItems(current => page === 1 ? next : [...(current || []), ...next])
      setHasMore(Boolean(body.hasMore))
    }).catch(err => {
      if (!cancelled) {
        if (page === 1) setItems([])
        setHasMore(false)
        setError(err instanceof Error ? err.message : String(err))
      }
    }).finally(() => {
      if (!cancelled) setBusy(false)
    })
    return () => { cancelled = true }
  }, [sourceId, value, page])

  const options = groups.flatMap(group => group.pairs.map(pair => ({
    label: groups.length > 1 ? `${group.name} / ${pair.name}` : pair.name,
    value: pair.value
  })))
  const coverHeight = kind === 'video' ? 84 : kind === 'audio' ? 132 : 186
  const tall = kind !== 'video'

  if (sources === null) {
    return <StateView tone="loading" label={t('discoverLoadingSources', { kind: t(KIND_KEY[kind]) })} />
  }
  if (sources.length === 0) {
    return (
      <EmptyState
        title={t('discoverNoSources', { kind: t(KIND_KEY[kind]) })}
        action={(
          <Button variant="primary" size="sm" onClick={() => shell.go('rules')}>
            {t('goRules')}
          </Button>
        )}
      />
    )
  }

  return (
    <section className="tdm-page">
      <div className="tdm-tabs-stack">
        <ScrollTabs
          id="tdm-discover-source"
          label={t('discoverSource')}
          value={sourceId}
          level="primary"
          disabled={busy && items === null}
          onChange={setSourceId}
          options={sources.map(source => ({ value: source.id, label: source.name }))}
        />
        {options.length > 0 ? (
          <ScrollTabs
            id="tdm-discover-category"
            label={t('discoverCategory')}
            value={value}
            level="secondary"
            disabled={busy && items === null}
            onChange={next => { setValue(next); setPage(1) }}
            options={options}
          />
        ) : null}
      </div>

      {error ? <Fault>{error}</Fault> : null}

      <div className="tdm-content-shell" id={`tdm-discover-source-${sourceId}-panel`}>
        {busy && items === null ? (
          <SkeletonGrid cells={8} tall={tall} />
        ) : null}
        {items && items.length === 0 && !error ? (
          <StateView
            tone="empty"
            label={groups.length === 0 ? t('discoverNoMap') : t('discoverEmpty')}
          />
        ) : null}
        {items && items.length > 0 ? (
          <FadeIn>
            <ul className={kind === 'video' ? 'tdm-cover-grid tdm-cover-grid--video' : 'tdm-cover-grid'}>
              {items.map((item, index) => (
                <li key={`${item.url}-${index}`}>
                  <button
                    type="button"
                    className="tdm-cover-card"
                    onClick={() => shell.openWork(workFromHit(item), from)}
                  >
                    <Cover
                      src={item.cover}
                      title={item.name}
                      width={140}
                      height={coverHeight}
                      fluid
                      className={kind === 'video' ? 'tdm-cover--video' : kind === 'audio' ? 'tdm-cover--audio' : undefined}
                    />
                    <span className="tdm-cover-card__title">{item.name}</span>
                    {item.author ? <span className="tdm-muted">{item.author}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
          </FadeIn>
        ) : null}
      </div>

      {hasMore ? (
        <Button
          variant="outline"
          disabled={busy}
          aria-busy={busy || undefined}
          icon={busy ? <Spinner size={14} /> : undefined}
          onClick={() => setPage(current => current + 1)}
        >
          {t('discoverNextPage')}
        </Button>
      ) : items && items.length > 0 && !busy ? (
        <p className="tdm-muted tdm-list-end">{t('listNoMore')}</p>
      ) : null}
    </section>
  )
}
