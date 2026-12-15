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

type CategoryView = {
  items: SearchHit[]
  page: number
  hasMore: boolean
  scrollTop: number
}

function categoryKey(sourceId: string, value: string): string {
  return `${sourceId}\0${value}`
}

function discoverScrollTop(node: HTMLElement | null): number {
  if (!node) return 0
  const slot = node.closest('.tdm-page-slot')
  const slotTop = slot instanceof HTMLElement ? slot.scrollTop : 0
  return Math.max(node.scrollTop, slotTop)
}

function setDiscoverScroll(node: HTMLElement | null, top: number): void {
  if (!node) return
  node.scrollTop = top
  const slot = node.closest('.tdm-page-slot')
  if (slot instanceof HTMLElement) slot.scrollTop = top
}

export function DiscoverPage({ kind, shell, from }: { kind: MediaKind, shell: Shell, from: PrimaryView }) {
  const { t } = useLocale()
  const [sources, setSources] = React.useState<SourceItem[] | null>(null)
  const [sourceId, setSourceId] = React.useState('')
  const [groups, setGroups] = React.useState<DiscoverGroup[]>([])
  const [mapSourceId, setMapSourceId] = React.useState('')
  const [value, setValue] = React.useState('')
  const [items, setItems] = React.useState<SearchHit[] | null>(null)
  const [page, setPage] = React.useState(1)
  const [hasMore, setHasMore] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)
  const shellRef = React.useRef(shell)
  const pageRef = React.useRef<HTMLElement>(null)
  const mapsRef = React.useRef(new Map<string, DiscoverGroup[]>())
  const viewsRef = React.useRef(new Map<string, CategoryView>())
  const pickedRef = React.useRef(new Map<string, string>())
  const itemsRef = React.useRef<SearchHit[] | null>(null)
  const mapSourceRef = React.useRef('')
  const valueRef = React.useRef('')
  shellRef.current = shell
  itemsRef.current = items
  mapSourceRef.current = mapSourceId
  valueRef.current = value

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

  const rememberLeaving = React.useCallback(() => {
    const previousId = mapSourceRef.current
    const previousValue = valueRef.current
    if (!previousId || !previousValue) return
    const key = categoryKey(previousId, previousValue)
    const existing = viewsRef.current.get(key)
    if (!existing || existing.items.length === 0) return
    viewsRef.current.set(key, {
      ...existing,
      scrollTop: discoverScrollTop(pageRef.current)
    })
  }, [])

  const applyCategory = React.useCallback((id: string, nextValue: string) => {
    const previousId = mapSourceRef.current
    const previousValue = valueRef.current
    if (previousId !== id || previousValue !== nextValue) rememberLeaving()
    pickedRef.current.set(id, nextValue)
    setValue(nextValue)
    const view = viewsRef.current.get(categoryKey(id, nextValue))
    // Empty and failed loads stay uncached, so the next visit requests them again.
    if (view && view.items.length > 0) {
      setItems(view.items)
      setPage(view.page)
      setHasMore(view.hasMore)
      setError(null)
      setBusy(false)
      return
    }
    setItems(null)
    setPage(1)
    setHasMore(false)
    setError(null)
    setBusy(true)
  }, [rememberLeaving])

  const applyMap = React.useCallback((id: string, next: DiscoverGroup[]) => {
    setMapSourceId(id)
    setGroups(next)
    const values = next.flatMap(group => group.pairs.map(pair => pair.value))
    const remembered = pickedRef.current.get(id)
    const nextValue = remembered && values.includes(remembered) ? remembered : (values[0] || '')
    if (!nextValue) {
      if (mapSourceRef.current !== id || valueRef.current) rememberLeaving()
      setValue('')
      setItems([])
      setPage(1)
      setHasMore(false)
      setError(null)
      setBusy(false)
      return
    }
    applyCategory(id, nextValue)
  }, [applyCategory, rememberLeaving])

  React.useEffect(() => {
    if (!sources) return
    const pending = shell.pendingDiscoverId
    if (!pending) return
    if (sources.some(source => source.id === pending)) setSourceId(pending)
    shell.clearPendingDiscover()
  }, [sources, shell])

  React.useEffect(() => {
    if (!sourceId) {
      setMapSourceId('')
      setGroups([])
      setValue('')
      setItems(null)
      setPage(1)
      setHasMore(false)
      setBusy(false)
      return
    }
    const known = mapsRef.current.get(sourceId)
    if (known) {
      applyMap(sourceId, known)
      return
    }
    let cancelled = false
    rememberLeaving()
    setBusy(true)
    setError(null)
    setMapSourceId('')
    setGroups([])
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
      mapsRef.current.set(sourceId, next)
      applyMap(sourceId, next)
    }).catch(err => {
      if (cancelled) return
      setMapSourceId(sourceId)
      setGroups([])
      setValue('')
      setItems([])
      setHasMore(false)
      setError(err instanceof Error ? err.message : String(err))
      setBusy(false)
    })
    return () => { cancelled = true }
  }, [sourceId, applyMap, rememberLeaving])

  React.useEffect(() => {
    if (!sourceId || !value || mapSourceId !== sourceId) return
    const key = categoryKey(sourceId, value)
    const view = viewsRef.current.get(key)
    if (view && view.items.length > 0 && page <= view.page) {
      setItems(view.items)
      setHasMore(view.hasMore)
      setBusy(false)
      setError(null)
      return
    }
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
      const merged = page === 1 ? next : [...(itemsRef.current || []), ...next]
      if (merged.length > 0) {
        const previous = viewsRef.current.get(key)
        viewsRef.current.set(key, {
          items: merged,
          page,
          hasMore: Boolean(body.hasMore),
          scrollTop: previous?.scrollTop ?? 0
        })
      } else {
        viewsRef.current.delete(key)
      }
      setItems(merged)
      setHasMore(Boolean(body.hasMore))
    }).catch(err => {
      if (cancelled) return
      if (page === 1) {
        viewsRef.current.delete(key)
        setItems([])
      }
      setHasMore(false)
      setError(err instanceof Error ? err.message : String(err))
    }).finally(() => {
      if (!cancelled) setBusy(false)
    })
    return () => { cancelled = true }
  }, [sourceId, mapSourceId, value, page])

  React.useLayoutEffect(() => {
    if (!pageRef.current || !sourceId) return
    if (mapSourceId !== sourceId || !value) {
      setDiscoverScroll(pageRef.current, 0)
      return
    }
    const view = viewsRef.current.get(categoryKey(sourceId, value))
    const top = view && view.items.length > 0 ? view.scrollTop : 0
    setDiscoverScroll(pageRef.current, top)
  }, [sourceId, mapSourceId, value])

  function selectSource(next: string) {
    setSourceId(next)
    const known = mapsRef.current.get(next)
    if (known) {
      applyMap(next, known)
      return
    }
    rememberLeaving()
    setBusy(true)
    setError(null)
    setMapSourceId('')
    setGroups([])
    setValue('')
    setItems(null)
    setPage(1)
    setHasMore(false)
  }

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
    <section ref={pageRef} className="tdm-page">
      <div className="tdm-tabs-stack">
        <ScrollTabs
          id="tdm-discover-source"
          label={t('discoverSource')}
          value={sourceId}
          level="primary"
          disabled={busy && items === null}
          onChange={selectSource}
          options={sources.map(source => ({ value: source.id, label: source.name }))}
        />
        {options.length > 0 ? (
          <ScrollTabs
            id="tdm-discover-category"
            label={t('discoverCategory')}
            value={value}
            level="secondary"
            disabled={busy && items === null}
            onChange={next => { if (sourceId) applyCategory(sourceId, next) }}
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
