import React from 'react'
import {
  Button,
  IconTrashOutlineRegular,
  Modal,
  Switch
} from '@deepseek-ai/dsh-client-ui-primitives'
import { ApiError, api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { MediaKind, Shell, SourceItem } from '../types.ts'
import { KIND_KEY } from '../types.ts'
import { EmptyState, FadeIn, Fault, FixedTabs, IconButton, SkeletonList, Spinner, StateView } from '../ui.tsx'

const KINDS: MediaKind[] = ['manga', 'novel', 'video', 'audio']
const STATUSES = ['all', 'enabled', 'disabled', 'script', 'unsupported'] as const

type StatusFilter = typeof STATUSES[number]

type ImportPreview = {
  name: string
  kind: MediaKind | null
  host: string
  author: string
  hasScript: boolean
  browserRequired: boolean
  replacing?: boolean
  willAdd?: boolean
}

type ImportRejection = {
  name: string
  reason: string
  code?: string
}

type ImportResponse = {
  needsConfirm: boolean
  needsKind: boolean
  rejected: ImportRejection[]
  preview: ImportPreview[]
  saved: SourceItem[]
  updated?: number
  sources: SourceItem[]
}

export function RulesPage({ shell, active = true }: { shell: Shell, active?: boolean }) {
  const { t, pushToast } = useLocale()
  const [sources, setSources] = React.useState<SourceItem[] | null>(null)
  const [loadError, setLoadError] = React.useState<string | null>(null)
  const [filter, setFilter] = React.useState<MediaKind | 'all'>('all')
  const [status, setStatus] = React.useState<StatusFilter>('all')
  const [query, setQuery] = React.useState('')
  const [text, setText] = React.useState('')
  const [kind, setKind] = React.useState<MediaKind | ''>('')
  const [pending, setPending] = React.useState<ImportResponse | null>(null)
  const [importError, setImportError] = React.useState<string | null>(null)
  const [importBusy, setImportBusy] = React.useState(false)
  const [actionBusy, setActionBusy] = React.useState(false)
  const [rowBusy, setRowBusy] = React.useState<string | null>(null)
  const [scriptOpen, setScriptOpen] = React.useState(false)
  const [importOpen, setImportOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>([])
  const [deleteIds, setDeleteIds] = React.useState<string[] | null>(null)
  const [detail, setDetail] = React.useState<{ summary: SourceItem, rule: Record<string, unknown> | null } | null>(null)
  const importTouched = React.useRef(false)
  const fileRef = React.useRef<HTMLInputElement>(null)
  const textRef = React.useRef<HTMLTextAreaElement>(null)

  const explain = React.useCallback((err: unknown) => {
    if (err instanceof ApiError && err.code) {
      if (err.code === 'UNSUPPORTED_TYPE') {
        const type = err.message.match(/\d+/)?.[0] ?? ''
        const translated = t('errUNSUPPORTED_TYPE', { type })
        if (translated !== 'errUNSUPPORTED_TYPE') return translated
      }
      const key = `err${err.code}`
      const translated = t(key)
      if (translated !== key) return translated
    }
    return err instanceof Error ? err.message : String(err)
  }, [t])

  const rejectionText = React.useCallback((item: ImportRejection) => {
    let reason = item.reason
    if (item.code === 'UNSUPPORTED_TYPE') {
      const type = item.reason.match(/\d+/)?.[0] ?? ''
      const translated = t('errUNSUPPORTED_TYPE', { type })
      if (translated !== 'errUNSUPPORTED_TYPE') reason = translated
    } else if (item.code) {
      const key = `err${item.code}`
      const translated = t(key)
      if (translated !== key) reason = translated
    }
    return t('rulesRejected', { name: item.name, reason })
  }, [t])

  const load = React.useCallback(() => {
    let cancelled = false
    api<{ sources: SourceItem[] }>('/sources')
      .then(body => {
        if (cancelled) return
        setSources(Array.isArray(body.sources) ? body.sources : [])
        setLoadError(null)
      })
      .catch(err => {
        if (!cancelled) setLoadError(explain(err))
      })
    return () => { cancelled = true }
  }, [explain])

  React.useEffect(() => {
    if (!active) return
    return load()
  }, [active, load])

  React.useEffect(() => {
    if (importTouched.current || sources === null) return
    setImportOpen(sources.length === 0)
  }, [sources])

  React.useEffect(() => {
    if (!sources) return
    const ids = new Set(sources.map(source => source.id))
    setSelected(current => current.filter(id => ids.has(id)))
  }, [sources])

  function openImport() {
    importTouched.current = true
    setImportOpen(true)
    window.setTimeout(() => textRef.current?.focus(), 0)
  }

  function shownKind(item: ImportPreview): MediaKind | null {
    return item.kind ?? (kind || null)
  }

  function previewLine(item: ImportPreview) {
    const picked = shownKind(item)
    const parts = [item.name]
    parts.push(picked ? t(KIND_KEY[picked]) : t('rulesPendingKind'))
    if (item.hasScript) parts.push(t('rulesHasScript'))
    if (item.browserRequired) parts.push(t('rulesUnsupported'))
    if (item.replacing) parts.push(t('rulesWillReplace'))
    if (item.willAdd) parts.push(t('rulesWillAdd'))
    return parts.join(' · ')
  }

  async function submitImport(confirmed: boolean, sourceText = text) {
    const payload = sourceText.replace(/^\uFEFF/, '')
    setText(payload)
    setImportBusy(true)
    setImportError(null)
    try {
      const body = await api<ImportResponse>('/sources/import', {
        method: 'POST',
        body: JSON.stringify({ text: payload, kind: kind || undefined, confirmed })
      })
      const waiting = body.needsConfirm || body.needsKind
      if (Array.isArray(body.sources)) setSources(body.sources)
      const updated = body.updated || 0
      const created = body.saved.length - updated
      if (body.saved.length > 0) {
        if (updated > 0 && created > 0) pushToast(t('rulesSavedMixed', { created, updated }), 'success')
        else if (updated > 0) pushToast(t('rulesUpdated', { count: updated }), 'success')
        else pushToast(t('rulesSaved', { count: body.saved.length }), 'success')
      } else if (!waiting && body.rejected.length === 0) {
        pushToast(t('rulesNothingSaved'))
      }
      if (!waiting && body.rejected.length === 0 && body.saved.length > 0) {
        setText('')
        setKind('')
        setPending(null)
        setScriptOpen(false)
      } else {
        setPending(waiting || body.rejected.length > 0 ? body : null)
        setScriptOpen(Boolean(body.needsConfirm && !confirmed))
      }
    } catch (err) {
      setImportError(explain(err))
    } finally {
      setImportBusy(false)
    }
  }

  async function runBatch(action: 'enable' | 'disable' | 'delete', ids: string[]) {
    setActionBusy(true)
    try {
      const body = await api<{ sources: SourceItem[] }>('/sources/batch', {
        method: 'POST',
        body: JSON.stringify({ action, ids })
      })
      setSources(body.sources)
      setSelected(current => current.filter(id => !ids.includes(id)))
      setDeleteIds(null)
      if (detail && ids.includes(detail.summary.id) && action === 'delete') setDetail(null)
      const key = action === 'enable' ? 'rulesBatchEnabled' : action === 'disable' ? 'rulesBatchDisabled' : 'rulesBatchDeleted'
      pushToast(t(key, { count: ids.length }), 'success')
    } catch (err) {
      pushToast(explain(err))
      load()
    } finally {
      setActionBusy(false)
    }
  }

  async function toggle(source: SourceItem, enabled: boolean) {
    setRowBusy(source.id)
    setSources(current => (current || []).map(item => item.id === source.id ? { ...item, enabled } : item))
    try {
      const body = await api<{ sources: SourceItem[] }>('/sources/enabled', {
        method: 'POST',
        body: JSON.stringify({ id: source.id, enabled })
      })
      setSources(body.sources)
    } catch (err) {
      setSources(current => (current || []).map(item => item.id === source.id ? { ...item, enabled: !enabled } : item))
      pushToast(explain(err))
    } finally {
      setRowBusy(null)
    }
  }

  async function openDetail(source: SourceItem) {
    setDetail({ summary: source, rule: null })
    setActionBusy(true)
    try {
      const body = await api<{ summary: SourceItem, rule: Record<string, unknown> }>('/sources/rule', {
        method: 'POST',
        body: JSON.stringify({ id: source.id })
      })
      setDetail(body)
    } catch (err) {
      setDetail(null)
      pushToast(explain(err))
    } finally {
      setActionBusy(false)
    }
  }

  async function changeKind(source: SourceItem, next: MediaKind) {
    if (next === source.kind) return
    setActionBusy(true)
    try {
      const body = await api<{ sources: SourceItem[] }>('/sources/kind', {
        method: 'POST',
        body: JSON.stringify({ id: source.id, kind: next })
      })
      setSources(body.sources)
      const updated = body.sources.find(item => item.id === source.id)
      setDetail(current => current && current.summary.id === source.id
        ? { ...current, summary: updated || { ...current.summary, kind: next }, rule: current.rule ? { ...current.rule, contentType: contentTypeOf(next) } : current.rule }
        : current)
      pushToast(t('rulesKindChanged', { name: source.name, kind: t(KIND_KEY[next]) }), 'success')
    } catch (err) {
      pushToast(explain(err))
    } finally {
      setActionBusy(false)
    }
  }

  async function exportSelected(ids: string[]) {
    setActionBusy(true)
    try {
      const body = await api<{ rules: unknown[] }>('/sources/export', {
        method: 'POST',
        body: JSON.stringify({ ids })
      })
      const blob = new Blob([`${JSON.stringify(body.rules, null, 2)}\n`], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'rules.json'
      link.click()
      URL.revokeObjectURL(url)
      pushToast(t('rulesExported', { count: body.rules.length }), 'success')
    } catch (err) {
      pushToast(explain(err))
    } finally {
      setActionBusy(false)
    }
  }

  function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : ''
      importTouched.current = true
      setImportOpen(true)
      void submitImport(false, raw)
    }
    reader.readAsText(file)
  }

  const list = sources ?? []
  const needle = query.trim().toLowerCase()
  const searched = list.filter(source => {
    if (!needle) return true
    return [source.name, source.host, source.author].some(value => (value || '').toLowerCase().includes(needle))
  })
  const kindMatched = searched.filter(source => filter === 'all' || source.kind === filter)
  const visible = kindMatched.filter(source => {
    if (status === 'enabled') return source.enabled
    if (status === 'disabled') return !source.enabled
    if (status === 'script') return source.hasScript
    if (status === 'unsupported') return source.browserRequired
    return true
  })
  const kindCounts = countBy(searched, source => source.kind)
  const filterOptions = [
    { value: 'all' as const, label: t('rulesCountLabel', { label: t('kindAll'), count: searched.length }) },
    ...KINDS.map(item => ({
      value: item,
      label: t('rulesCountLabel', { label: t(KIND_KEY[item]), count: kindCounts[item] || 0 })
    }))
  ]
  const statusCounts: Record<StatusFilter, number> = {
    all: kindMatched.length,
    enabled: kindMatched.filter(source => source.enabled).length,
    disabled: kindMatched.filter(source => !source.enabled).length,
    script: kindMatched.filter(source => source.hasScript).length,
    unsupported: kindMatched.filter(source => source.browserRequired).length
  }
  const statusLabels: Record<StatusFilter, string> = {
    all: t('rulesStatusAll'),
    enabled: t('rulesEnabled'),
    disabled: t('rulesDisabled'),
    script: t('rulesHasScript'),
    unsupported: t('rulesUnsupported')
  }
  const statusOptions = STATUSES.map(item => ({
    value: item,
    label: t('rulesCountLabel', { label: statusLabels[item], count: statusCounts[item] })
  }))
  const allVisibleSelected = visible.length > 0 && visible.every(source => selected.includes(source.id))
  const scriptItems = (pending?.preview || []).filter(item => item.hasScript)
  const deleteNames = (deleteIds || []).map(id => list.find(source => source.id === id)?.name || id)

  function kindPicker(id: string) {
    return (
      <div className="tdm-tabs tdm-tabs--primary" role="tablist" aria-label={t('rulesKindGroup')} id={id}>
        {KINDS.map(item => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={kind === item}
            className="tdm-tab tdm-tab--primary"
            onClick={() => setKind(item)}
          >
            {t(KIND_KEY[item])}
          </button>
        ))}
      </div>
    )
  }

  return (
    <section className="tdm-page">
      <div className="tdm-import">
        <div className="tdm-toolbar-row">
          <h2 className="tdm-section-title">{t('rulesImport')}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              importTouched.current = true
              setImportOpen(current => !current)
            }}
          >
            {importOpen ? t('rulesImportHide') : t('rulesImportShow')}
          </Button>
        </div>
        {importOpen ? (
          <>
            <textarea
              ref={textRef}
              className="tdm-field"
              value={text}
              onChange={event => {
                const next = event.target.value
                setText(next)
                setPending(null)
                setScriptOpen(false)
                setImportError(null)
                if (next.trim() === '') setKind('')
              }}
              placeholder={t('rulesImportPlaceholder')}
              aria-label={t('rulesImportLabel')}
              rows={3}
            />
            <div className="tdm-read-tools">
              <Button
                variant="primary"
                disabled={importBusy || text.trim() === ''}
                icon={importBusy ? <Spinner size={14} /> : undefined}
                onClick={() => {
                  if (pending?.needsConfirm && !scriptOpen) {
                    setScriptOpen(true)
                    return
                  }
                  void submitImport(pending?.needsConfirm === true)
                }}
              >
                {pending?.needsConfirm ? t('rulesImportConfirm') : t('rulesImportAction')}
              </Button>
              <Button variant="outline" disabled={importBusy} onClick={() => fileRef.current?.click()}>
                {t('rulesImportFile')}
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept=".json,application/json,text/plain,.txt"
                hidden
                onChange={onFile}
              />
            </div>
            {pending && (pending.preview.length > 0 || pending.rejected.length > 0 || pending.needsKind) ? (
              <div className="tdm-preview">
                {pending.needsKind ? kindPicker('tdm-rules-kind') : null}
                {pending.preview.length > 0 ? (
                  <ul className="tdm-muted" style={{ margin: 0, paddingLeft: 18 }}>
                    {pending.preview.slice(0, 12).map((item, index) => (
                      <li key={`${item.name}-${index}`}>{previewLine(item)}</li>
                    ))}
                    {pending.preview.length > 12 ? <li>{t('rulesMorePreview', { count: pending.preview.length - 12 })}</li> : null}
                  </ul>
                ) : null}
                {pending.rejected.length > 0 ? (
                  <ul className="tdm-error-list">
                    {pending.rejected.map((item, index) => (
                      <li key={`${item.name}-${index}`}>{rejectionText(item)}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
            {importError ? <Fault>{importError}</Fault> : null}
          </>
        ) : null}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="tdm-toolbar-row">
          <h2 className="tdm-section-title">{t('rulesImported')}</h2>
          {visible.length > 0 ? (
            <input
              className="tdm-check"
              type="checkbox"
              checked={allVisibleSelected}
              aria-label={t('rulesSelectAll')}
              onChange={() => {
                setSelected(current => {
                  const visibleIds = visible.map(source => source.id)
                  if (allVisibleSelected) return current.filter(id => !visibleIds.includes(id))
                  return [...new Set([...current, ...visibleIds])]
                })
              }}
            />
          ) : null}
          <input
            className="tdm-field tdm-field--line"
            type="search"
            value={query}
            placeholder={t('rulesSearchPlaceholder')}
            aria-label={t('rulesSearchLabel')}
            onChange={event => setQuery(event.target.value)}
          />
        </div>
        <div className="tdm-tabs-stack">
          <FixedTabs
            id="tdm-rules-filter"
            label={t('rulesFilter')}
            value={filter}
            onChange={setFilter}
            options={filterOptions}
          />
          <FixedTabs
            id="tdm-rules-status"
            label={t('rulesStatus')}
            value={status}
            onChange={setStatus}
            options={statusOptions}
          />
        </div>
        {selected.length > 0 ? (
          <div className="tdm-read-tools">
            <span className="tdm-muted">{t('rulesSelected', { count: selected.length })}</span>
            <Button size="sm" variant="outline" disabled={actionBusy} onClick={() => void runBatch('enable', selected)}>{t('rulesEnableSelected')}</Button>
            <Button size="sm" variant="outline" disabled={actionBusy} onClick={() => void runBatch('disable', selected)}>{t('rulesDisableSelected')}</Button>
            <Button size="sm" variant="outline" disabled={actionBusy} onClick={() => setDeleteIds(selected)}>{t('delete')}</Button>
            <Button size="sm" variant="outline" disabled={actionBusy} onClick={() => void exportSelected(selected)}>{t('rulesExport')}</Button>
          </div>
        ) : null}
        {loadError && sources ? <Fault>{loadError}</Fault> : null}
        {sources === null && loadError ? (
          <StateView
            tone="error"
            label={loadError}
            action={<Button size="sm" variant="outline" onClick={() => load()}>{t('rulesRetry')}</Button>}
          />
        ) : null}
        {sources === null && !loadError ? <SkeletonList rows={4} plain label={t('rulesLoading')} /> : null}
        {sources && visible.length === 0 ? (
          <EmptyState
            title={sources.length === 0 ? t('rulesEmptyAll') : query || status !== 'all' ? t('rulesEmptyFilter') : t('rulesEmptyKind')}
            action={sources.length === 0 ? (
              <Button variant="primary" size="sm" onClick={openImport}>{t('rulesImportShow')}</Button>
            ) : undefined}
          />
        ) : null}
        {sources && visible.length > 0 ? (
          <FadeIn>
            <ul className="tdm-row-list">
              {visible.map(source => {
                const toggling = rowBusy === source.id
                const meta = [source.host, source.author].filter(Boolean).join(' · ')
                return (
                  <li key={source.id} className={source.enabled ? 'tdm-source-row' : 'tdm-source-row tdm-source-row--off'}>
                    <input
                      className="tdm-check"
                      type="checkbox"
                      checked={selected.includes(source.id)}
                      aria-label={t('rulesSelect', { name: source.name })}
                      onChange={() => {
                        setSelected(current => current.includes(source.id)
                          ? current.filter(id => id !== source.id)
                          : [...current, source.id])
                      }}
                    />
                    <div className="tdm-source-row__main">
                      <button type="button" className="tdm-text-button" onClick={() => void openDetail(source)}>
                        {source.name}
                      </button>
                      {meta ? <div className="tdm-source-row__meta">{meta}</div> : null}
                    </div>
                    <div className="tdm-source-row__tags">
                      {filter === 'all' ? <span className="tdm-tag">{t(KIND_KEY[source.kind])}</span> : null}
                      {source.hasScript ? <span className="tdm-tag">{t('rulesHasScript')}</span> : null}
                      {source.browserRequired ? <span className="tdm-tag tdm-tag--warn">{t('rulesUnsupported')}</span> : null}
                    </div>
                    <div className="tdm-source-row__actions">
                      {source.enabled && !source.browserRequired ? (
                        <Button size="sm" variant="ghost" onClick={() => {
                          setDetail(null)
                          shell.openDiscover(source.kind, source.id)
                        }}>
                          {t('rulesGoDiscover')}
                        </Button>
                      ) : null}
                      {toggling ? <Spinner size={14} label={t('loading')} /> : (
                        <Switch
                          checked={source.enabled}
                          disabled={Boolean(rowBusy) || actionBusy}
                          label={`${t(source.enabled ? 'rulesEnabled' : 'rulesDisabled')} ${source.name}`}
                          onChange={enabled => void toggle(source, enabled)}
                        />
                      )}
                      <IconButton
                        variant="ghost"
                        label={t('rulesDeleteNamed', { name: source.name })}
                        disabled={actionBusy}
                        icon={<IconTrashOutlineRegular size={14} />}
                        onClick={() => setDeleteIds([source.id])}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
          </FadeIn>
        ) : null}
      </div>

      <Modal
        open={scriptOpen}
        onClose={() => { if (!importBusy) setScriptOpen(false) }}
        title={t('rulesScriptTitle')}
        closeLabel={t('close')}
        tone="warning"
        description={t('rulesScriptWarning')}
        footer={(
          <>
            <Button variant="ghost" disabled={importBusy} onClick={() => setScriptOpen(false)}>{t('cancel')}</Button>
            <Button
              variant="primary"
              disabled={importBusy}
              icon={importBusy ? <Spinner size={14} /> : undefined}
              onClick={() => void submitImport(true)}
            >
              {t('rulesImportConfirm')}
            </Button>
          </>
        )}
      >
        <div className="tdm-preview">
          {pending?.needsKind ? kindPicker('tdm-rules-kind-modal') : null}
          {scriptItems.length > 0 ? (
            <ul className="tdm-muted" style={{ margin: 0, paddingLeft: 18 }}>
              {scriptItems.slice(0, 12).map((item, index) => (
                <li key={`${item.name}-${index}`}>{previewLine(item)}</li>
              ))}
              {scriptItems.length > 12 ? <li>{t('rulesMorePreview', { count: scriptItems.length - 12 })}</li> : null}
            </ul>
          ) : null}
        </div>
      </Modal>

      <Modal
        open={Boolean(deleteIds)}
        onClose={() => { if (!actionBusy) setDeleteIds(null) }}
        title={t('rulesDeleteTitle')}
        closeLabel={t('close')}
        tone="warning"
        description={deleteIds && deleteIds.length === 1
          ? t('rulesDeleteDescription', { name: deleteNames[0] || '' })
          : t('rulesDeleteMany', { count: deleteIds?.length || 0 })}
        footer={(
          <>
            <Button variant="ghost" disabled={actionBusy} onClick={() => setDeleteIds(null)}>{t('cancel')}</Button>
            <Button
              variant="primary"
              disabled={actionBusy || !deleteIds?.length}
              icon={actionBusy ? <Spinner size={14} /> : undefined}
              onClick={() => deleteIds && void runBatch('delete', deleteIds)}
            >
              {t('rulesDeleteConfirm')}
            </Button>
          </>
        )}
      />

      <Modal
        open={Boolean(detail)}
        onClose={() => { if (!actionBusy) setDetail(null) }}
        title={detail?.summary.name || t('rulesDetail')}
        closeLabel={t('close')}
        footer={(
          <Button variant="ghost" disabled={actionBusy} onClick={() => setDetail(null)}>{t('close')}</Button>
        )}
      >
        {detail ? (
          <div className="tdm-preview">
            {detail.summary.host || detail.summary.author ? (
              <p className="tdm-muted" style={{ margin: 0 }}>
                {[detail.summary.host, detail.summary.author].filter(Boolean).join(' · ')}
              </p>
            ) : null}
            <FixedTabs
              id="tdm-rules-detail-kind"
              label={t('rulesKindGroup')}
              value={detail.summary.kind}
              onChange={next => void changeKind(detail.summary, next)}
              options={KINDS.map(item => ({ value: item, label: t(KIND_KEY[item]) }))}
            />
            {detail.summary.enabled && !detail.summary.browserRequired ? (
              <Button size="sm" variant="outline" onClick={() => {
                const target = detail.summary
                setDetail(null)
                shell.openDiscover(target.kind, target.id)
              }}>
                {t('rulesGoDiscover')}
              </Button>
            ) : null}
            {detail.rule ? (
              <pre className="tdm-rule-json">{JSON.stringify(detail.rule, null, 2)}</pre>
            ) : (
              <Spinner size={16} label={t('loading')} />
            )}
          </div>
        ) : null}
      </Modal>
    </section>
  )
}

function countBy(sources: SourceItem[], pick: (source: SourceItem) => MediaKind) {
  const counts: Partial<Record<MediaKind, number>> = {}
  for (const source of sources) {
    const key = pick(source)
    counts[key] = (counts[key] || 0) + 1
  }
  return counts
}

function contentTypeOf(kind: MediaKind) {
  if (kind === 'manga') return 0
  if (kind === 'novel') return 1
  if (kind === 'video') return 2
  return 3
}
