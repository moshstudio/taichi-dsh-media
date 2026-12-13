import React from 'react'
import { useActivate } from 'react-activation'
import {
  Button,
  Input,
  IconTrashOutlineRegular,
  Modal,
  Switch,
  Tooltip,
  useRowDragPreview
} from '@deepseek-ai/dsh-client-ui-primitives'
import { ApiError, api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import {
  applySourceOrder,
  moveVisibleId,
  nudgeVisibleId,
  sameIdOrder,
  type DropEdge
} from '../../source-order.ts'
import type { MediaKind, Shell, SourceItem } from '../types.ts'
import { KIND_KEY } from '../types.ts'
import { DragHandle, EmptyState, FadeIn, Fault, IconButton, ScrollTabs, SkeletonList, Spinner, StateView } from '../ui.tsx'

const SOURCE_DRAG_TYPE = 'application/x-tdm-source-order'

const KINDS: MediaKind[] = ['manga', 'novel', 'video', 'audio']
const STATUSES = ['all', 'enabled', 'disabled', 'script', 'unsupported'] as const
const TEST_STATUSES = ['test-ok', 'test-fail', 'test-skip'] as const

type StatusFilter = typeof STATUSES[number] | typeof TEST_STATUSES[number]

type SourceTestStatus = 'ok' | 'fail' | 'skip' | 'running'

type SourceTestResult = {
  id: string
  name: string
  status: Exclude<SourceTestStatus, 'running'>
  method?: 'search' | 'discover'
  hits?: number
  message?: string
  ms: number
}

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

export function RulesPage({ shell }: { shell: Shell }) {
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
  const [busyIds, setBusyIds] = React.useState<ReadonlySet<string>>(() => new Set())
  const [detailLoading, setDetailLoading] = React.useState(false)
  const [kindBusy, setKindBusy] = React.useState(false)
  const [scriptOpen, setScriptOpen] = React.useState(false)
  const [importOpen, setImportOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>([])
  const [deleteIds, setDeleteIds] = React.useState<string[] | null>(null)
  const [detail, setDetail] = React.useState<{ summary: SourceItem, rule: Record<string, unknown> | null } | null>(null)
  const [testBusy, setTestBusy] = React.useState(false)
  const [testResults, setTestResults] = React.useState<Record<string, SourceTestStatus | SourceTestResult> | null>(null)
  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const [testKeyword, setTestKeyword] = React.useState(shell.settings.testKeyword)
  const [settingsBusy, setSettingsBusy] = React.useState(false)
  const [settingsError, setSettingsError] = React.useState<string | null>(null)
  const [draggingId, setDraggingId] = React.useState<string | null>(null)
  const [dropTarget, setDropTarget] = React.useState<{ id: string, edge: DropEdge } | null>(null)
  const [orderBusy, setOrderBusy] = React.useState(false)
  const importTouched = React.useRef(false)
  const loadGen = React.useRef(0)
  const detailGen = React.useRef(0)
  const kindGen = React.useRef(0)
  const testGen = React.useRef(0)
  const orderGen = React.useRef(0)
  const dropTargetRef = React.useRef<{ id: string, edge: DropEdge } | null>(null)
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
    const gen = ++loadGen.current
    api<{ sources: SourceItem[] }>('/sources')
      .then(body => {
        if (gen !== loadGen.current) return
        setSources(Array.isArray(body.sources) ? body.sources : [])
        setLoadError(null)
      })
      .catch(err => {
        if (gen !== loadGen.current) return
        setLoadError(explain(err))
      })
  }, [explain])

  React.useEffect(() => { load() }, [load])
  useActivate(() => { load() })

  React.useEffect(() => {
    if (importTouched.current || sources === null || pending) return
    setImportOpen(sources.length === 0)
  }, [sources, pending])

  React.useEffect(() => {
    if (!sources) return
    const ids = new Set(sources.map(source => source.id))
    setSelected(current => current.filter(id => ids.has(id)))
    setTestResults(current => {
      if (!current) return current
      let changed = false
      const next: Record<string, SourceTestStatus | SourceTestResult> = {}
      for (const [id, value] of Object.entries(current)) {
        if (!ids.has(id)) {
          changed = true
          continue
        }
        next[id] = value
      }
      if (!changed && Object.keys(next).length === Object.keys(current).length) return current
      return Object.keys(next).length > 0 ? next : null
    })
  }, [sources])

  React.useEffect(() => {
    setSelected([])
    setDraggingId(null)
    dropTargetRef.current = null
    setDropTarget(null)
  }, [filter, status, query])

  React.useEffect(() => {
    if (!testResults && (TEST_STATUSES as readonly string[]).includes(status)) setStatus('all')
  }, [testResults, status])

  function openImport() {
    importTouched.current = true
    setImportOpen(true)
    window.setTimeout(() => textRef.current?.focus(), 0)
  }

  function collapseImport() {
    importTouched.current = true
    setImportOpen(false)
  }

  function openSettings() {
    setTestKeyword(shell.settings.testKeyword)
    setSettingsError(null)
    setSettingsOpen(true)
  }

  async function saveSettings() {
    const next = testKeyword.trim()
    setSettingsBusy(true)
    setSettingsError(null)
    try {
      await shell.updateSettings({ testKeyword: next })
      setSettingsOpen(false)
    } catch (err) {
      setSettingsError(err instanceof Error ? err.message : String(err))
    } finally {
      setSettingsBusy(false)
    }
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
    importTouched.current = true
    setImportOpen(true)
    setText(payload)
    setImportBusy(true)
    setImportError(null)
    try {
      const body = await api<ImportResponse>('/sources/import', {
        method: 'POST',
        body: JSON.stringify({ text: payload, kind: kind || undefined, confirmed })
      })
      const waiting = body.needsConfirm || body.needsKind
      if (Array.isArray(body.sources)) {
        setSources(body.sources)
        setLoadError(null)
      }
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
        if (waiting || body.rejected.length > 0) setImportOpen(true)
      }
    } catch (err) {
      setImportError(explain(err))
      setImportOpen(true)
    } finally {
      setImportBusy(false)
    }
  }

  async function runBatch(action: 'enable' | 'disable' | 'delete', ids: string[]) {
    const singleName = ids.length === 1
      ? ((sources || []).find(source => source.id === ids[0])?.name || ids[0])
      : ''
    setActionBusy(true)
    try {
      const body = await api<{ sources: SourceItem[] }>('/sources/batch', {
        method: 'POST',
        body: JSON.stringify({ action, ids })
      })
      setSources(body.sources)
      setLoadError(null)
      setSelected(current => current.filter(id => !ids.includes(id)))
      setDeleteIds(null)
      if (detail && ids.includes(detail.summary.id) && action === 'delete') setDetail(null)
      if (action === 'delete' && ids.length === 1) {
        pushToast(t('rulesDeleted', { name: singleName }), 'success')
      } else {
        const key = action === 'enable' ? 'rulesBatchEnabled' : action === 'disable' ? 'rulesBatchDisabled' : 'rulesBatchDeleted'
        pushToast(t(key, { count: ids.length }), 'success')
      }
    } catch (err) {
      pushToast(explain(err))
      load()
    } finally {
      setActionBusy(false)
    }
  }

  const patchSource = React.useCallback((id: string, patch: Partial<SourceItem>) => {
    setSources(current => {
      if (!current) return current
      let changed = false
      const next = current.map(item => {
        if (item.id !== id) return item
        const merged = { ...item, ...patch }
        if (
          merged.enabled === item.enabled
          && merged.kind === item.kind
          && merged.name === item.name
          && merged.host === item.host
          && merged.author === item.author
          && merged.hasScript === item.hasScript
          && merged.browserRequired === item.browserRequired
        ) return item
        changed = true
        return merged
      })
      return changed ? next : current
    })
  }, [])

  const markBusy = React.useCallback((id: string, busy: boolean) => {
    setBusyIds(current => {
      const has = current.has(id)
      if (busy === has) return current
      const next = new Set(current)
      if (busy) next.add(id)
      else next.delete(id)
      return next
    })
  }, [])

  const toggle = React.useCallback(async (source: SourceItem, enabled: boolean) => {
    markBusy(source.id, true)
    patchSource(source.id, { enabled })
    try {
      const body = await api<{ sources: SourceItem[] }>('/sources/enabled', {
        method: 'POST',
        body: JSON.stringify({ id: source.id, enabled })
      })
      const confirmed = body.sources.find(item => item.id === source.id)
      if (confirmed) patchSource(source.id, { enabled: confirmed.enabled })
      else setSources(body.sources)
      setLoadError(null)
    } catch (err) {
      patchSource(source.id, { enabled: !enabled })
      pushToast(explain(err))
    } finally {
      markBusy(source.id, false)
    }
  }, [explain, markBusy, patchSource, pushToast])

  const selectSource = React.useCallback((id: string, next: boolean) => {
    setSelected(current => {
      const has = current.includes(id)
      if (next === has) return current
      return next ? [...current, id] : current.filter(item => item !== id)
    })
  }, [])

  const requestDelete = React.useCallback((id: string) => {
    setDeleteIds([id])
  }, [])

  const openDiscover = React.useCallback((source: SourceItem) => {
    setDetail(null)
    shell.openDiscover(source.kind, source.id)
  }, [shell])

  const runTest = React.useCallback(async (ids: string[]) => {
    const unique = [...new Set(ids)]
    if (unique.length === 0) {
      pushToast(t('rulesTestNeedSelect'))
      return
    }
    const gen = ++testGen.current
    setTestBusy(true)
    const merged: Record<string, SourceTestStatus | SourceTestResult> = {}
    setTestResults(current => {
      Object.assign(merged, current || {})
      for (const id of unique) merged[id] = 'running'
      return { ...merged }
    })
    try {
      const chunks: string[][] = []
      for (let index = 0; index < unique.length; index += 40) chunks.push(unique.slice(index, index + 40))
      for (const chunk of chunks) {
        if (gen !== testGen.current) return
        const body = await api<{ results: SourceTestResult[] }>('/sources/test', {
          method: 'POST',
          body: JSON.stringify({ ids: chunk })
        })
        for (const result of body.results) merged[result.id] = result
        setTestResults({ ...merged })
      }
      if (gen !== testGen.current) return
      const values = unique.map(id => merged[id])
      const ok = values.filter(item => typeof item === 'object' && item.status === 'ok').length
      const fail = values.filter(item => typeof item === 'object' && item.status === 'fail').length
      const skip = values.filter(item => typeof item === 'object' && item.status === 'skip').length
      setSelected(unique.filter(id => {
        const item = merged[id]
        return typeof item === 'object' && (item.status === 'fail' || item.status === 'skip')
      }))
      pushToast(t('rulesTestDone', { ok, fail, skip }), 'success')
    } catch (err) {
      if (gen !== testGen.current) return
      setTestResults(current => {
        if (!current) return current
        const next = { ...current }
        for (const id of unique) {
          if (next[id] === 'running') delete next[id]
        }
        return Object.keys(next).length > 0 ? next : null
      })
      pushToast(explain(err))
    } finally {
      if (gen === testGen.current) setTestBusy(false)
    }
  }, [explain, pushToast, t])

  const clearTestResults = React.useCallback(() => {
    testGen.current += 1
    setTestBusy(false)
    setTestResults(null)
    setStatus(current => (TEST_STATUSES as readonly string[]).includes(current) ? 'all' : current)
  }, [])

  const clearDrag = React.useCallback(() => {
    setDraggingId(null)
    dropTargetRef.current = null
    setDropTarget(null)
  }, [])

  const persistOrder = React.useCallback(async (visibleOrderedIds: string[]) => {
    const previous = sources
    if (!previous || visibleOrderedIds.length < 2) return
    const next = applySourceOrder(previous, visibleOrderedIds)
    if (sameIdOrder(previous, next)) return
    const gen = ++orderGen.current
    setSources(next)
    setOrderBusy(true)
    try {
      const body = await api<{ sources: SourceItem[] }>('/sources/order', {
        method: 'POST',
        body: JSON.stringify({ ids: visibleOrderedIds })
      })
      if (gen !== orderGen.current) return
      setSources(body.sources)
      setLoadError(null)
    } catch (err) {
      if (gen !== orderGen.current) return
      setSources(previous)
      pushToast(explain(err) || t('rulesReorderFailed'))
    } finally {
      if (gen === orderGen.current) setOrderBusy(false)
    }
  }, [explain, pushToast, sources, t])

  const openDetail = React.useCallback(async (source: SourceItem) => {
    const gen = ++detailGen.current
    setDetail({ summary: source, rule: null })
    setDetailLoading(true)
    try {
      const body = await api<{ summary: SourceItem, rule: Record<string, unknown> }>('/sources/rule', {
        method: 'POST',
        body: JSON.stringify({ id: source.id })
      })
      if (gen !== detailGen.current) return
      setDetail(body)
    } catch (err) {
      if (gen !== detailGen.current) return
      setDetail(current => (current && current.summary.id === source.id ? null : current))
      pushToast(explain(err))
    } finally {
      if (gen === detailGen.current) setDetailLoading(false)
    }
  }, [explain, pushToast])

  async function changeKind(source: SourceItem, next: MediaKind) {
    if (next === source.kind) return
    const gen = ++kindGen.current
    setKindBusy(true)
    try {
      const body = await api<{ sources: SourceItem[] }>('/sources/kind', {
        method: 'POST',
        body: JSON.stringify({ id: source.id, kind: next })
      })
      if (gen !== kindGen.current) return
      setSources(body.sources)
      setLoadError(null)
      const updated = body.sources.find(item => item.id === source.id)
      setDetail(current => current && current.summary.id === source.id
        ? { ...current, summary: updated || { ...current.summary, kind: next }, rule: current.rule ? { ...current.rule, contentType: contentTypeOf(next) } : current.rule }
        : current)
      pushToast(t('rulesKindChanged', { name: source.name, kind: t(KIND_KEY[next]) }), 'success')
    } catch (err) {
      if (gen !== kindGen.current) return
      pushToast(explain(err))
    } finally {
      if (gen === kindGen.current) setKindBusy(false)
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
      link.rel = 'noopener'
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 2_000)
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
    reader.onerror = () => {
      pushToast(t('rulesFileError'))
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
  const testStatusOf = React.useCallback((id: string): SourceTestStatus | null => {
    const value = testResults?.[id]
    if (!value) return null
    return typeof value === 'string' ? value : value.status
  }, [testResults])

  const visible = kindMatched.filter(source => {
    if (status === 'enabled') return source.enabled
    if (status === 'disabled') return !source.enabled
    if (status === 'script') return source.hasScript
    if (status === 'unsupported') return source.browserRequired
    if (status === 'test-ok') return testStatusOf(source.id) === 'ok'
    if (status === 'test-fail') return testStatusOf(source.id) === 'fail'
    if (status === 'test-skip') return testStatusOf(source.id) === 'skip'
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
  const testedIds = kindMatched.filter(source => {
    const statusValue = testStatusOf(source.id)
    return statusValue === 'ok' || statusValue === 'fail' || statusValue === 'skip'
  })
  const statusCounts: Record<StatusFilter, number> = {
    all: kindMatched.length,
    enabled: kindMatched.filter(source => source.enabled).length,
    disabled: kindMatched.filter(source => !source.enabled).length,
    script: kindMatched.filter(source => source.hasScript).length,
    unsupported: kindMatched.filter(source => source.browserRequired).length,
    'test-ok': kindMatched.filter(source => testStatusOf(source.id) === 'ok').length,
    'test-fail': kindMatched.filter(source => testStatusOf(source.id) === 'fail').length,
    'test-skip': kindMatched.filter(source => testStatusOf(source.id) === 'skip').length
  }
  const statusLabels: Record<StatusFilter, string> = {
    all: t('rulesStatusAll'),
    enabled: t('rulesEnabled'),
    disabled: t('rulesDisabled'),
    script: t('rulesHasScript'),
    unsupported: t('rulesUnsupported'),
    'test-ok': t('rulesTestOk'),
    'test-fail': t('rulesTestFail'),
    'test-skip': t('rulesTestSkip')
  }
  const statusOptions = [
    ...STATUSES.map(item => ({
      value: item,
      label: t('rulesCountLabel', { label: statusLabels[item], count: statusCounts[item] })
    })),
    ...(testResults ? TEST_STATUSES.map(item => ({
      value: item,
      label: t('rulesCountLabel', { label: statusLabels[item], count: statusCounts[item] })
    })) : [])
  ]
  const allVisibleSelected = visible.length > 0 && visible.every(source => selected.includes(source.id))
  const someVisibleSelected = visible.some(source => selected.includes(source.id))
  const scriptItems = (pending?.preview || []).filter(item => item.hasScript)
  const deleteNames = (deleteIds || []).map(id => list.find(source => source.id === id)?.name || id)
  const needsKindFirst = Boolean(pending?.needsKind && !kind)
  const importDisabled = importBusy || text.trim() === '' || needsKindFirst
  const testSummary = testResults
    ? {
      ok: Object.values(testResults).filter(item => typeof item === 'object' && item.status === 'ok').length,
      fail: Object.values(testResults).filter(item => typeof item === 'object' && item.status === 'fail').length,
      skip: Object.values(testResults).filter(item => typeof item === 'object' && item.status === 'skip').length,
      running: Object.values(testResults).filter(item => item === 'running').length
    }
    : null
  const unavailableIds = testedIds
    .filter(source => {
      const value = testStatusOf(source.id)
      return value === 'fail' || value === 'skip'
    })
    .map(source => source.id)

  const selectAllRef = React.useCallback((node: HTMLInputElement | null) => {
    if (node) node.indeterminate = someVisibleSelected && !allVisibleSelected
  }, [someVisibleSelected, allVisibleSelected])

  const canReorder = visible.length > 1
  const reorderLocked = orderBusy || actionBusy || testBusy
  const visibleIds = React.useMemo(() => visible.map(source => source.id), [visible])

  const onRowDragStart = React.useCallback((event: React.DragEvent<HTMLButtonElement>, id: string) => {
    if (!canReorder || reorderLocked) {
      event.preventDefault()
      return
    }
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData(SOURCE_DRAG_TYPE, id)
    event.dataTransfer.setData('text/plain', id)
    setDraggingId(id)
    dropTargetRef.current = null
    setDropTarget(null)
  }, [canReorder, reorderLocked])

  const onRowDragOver = React.useCallback((event: React.DragEvent<HTMLLIElement>, targetId: string) => {
    if (!draggingId || draggingId === targetId) return
    if (!event.dataTransfer.types.includes(SOURCE_DRAG_TYPE) && !event.dataTransfer.types.includes('text/plain')) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    const rect = event.currentTarget.getBoundingClientRect()
    const edge: DropEdge = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
    if (dropTargetRef.current?.id === targetId && dropTargetRef.current.edge === edge) return
    dropTargetRef.current = { id: targetId, edge }
    setDropTarget(dropTargetRef.current)
  }, [draggingId])

  const onRowDrop = React.useCallback((event: React.DragEvent<HTMLLIElement>, targetId: string) => {
    event.preventDefault()
    const fromId = event.dataTransfer.getData(SOURCE_DRAG_TYPE) || event.dataTransfer.getData('text/plain') || draggingId
    const edge = dropTargetRef.current?.id === targetId
      ? dropTargetRef.current.edge
      : (event.clientY < event.currentTarget.getBoundingClientRect().top + event.currentTarget.getBoundingClientRect().height / 2 ? 'before' : 'after')
    clearDrag()
    if (!fromId || !canReorder || reorderLocked) return
    const nextVisible = moveVisibleId(visibleIds, fromId, targetId, edge)
    if (nextVisible.join('\0') === visibleIds.join('\0')) return
    void persistOrder(nextVisible)
  }, [canReorder, clearDrag, draggingId, persistOrder, reorderLocked, visibleIds])

  const onHandleKeyDown = React.useCallback((event: React.KeyboardEvent<HTMLButtonElement>, id: string) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    if (!canReorder || reorderLocked) return
    event.preventDefault()
    const nextVisible = nudgeVisibleId(visibleIds, id, event.key === 'ArrowUp' ? -1 : 1)
    if (nextVisible.join('\0') === visibleIds.join('\0')) return
    void persistOrder(nextVisible)
  }, [canReorder, persistOrder, reorderLocked, visibleIds])

  function kindPicker(id: string) {
    return (
      <div className="tdm-kind-picker">
        <span className="tdm-kind-picker__label" id={`${id}-label`}>{t('rulesKindGroup')}</span>
        <div className="tdm-tabs tdm-tabs--primary" role="tablist" aria-labelledby={`${id}-label`} id={id}>
          {KINDS.map((item, index) => (
            <button
              key={item}
              type="button"
              role="tab"
              tabIndex={kind === item || (!kind && index === 0) ? 0 : -1}
              aria-selected={kind === item}
              className="tdm-tab tdm-tab--primary"
              onClick={() => setKind(item)}
              onKeyDown={event => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
                event.preventDefault()
                const at = kind ? KINDS.indexOf(kind) : index
                const next = event.key === 'ArrowRight'
                  ? KINDS[(at + 1) % KINDS.length]
                  : KINDS[(at - 1 + KINDS.length) % KINDS.length]
                setKind(next)
                const root = event.currentTarget.parentElement
                const tabs = root ? [...root.querySelectorAll<HTMLElement>('[role="tab"]')] : []
                tabs[KINDS.indexOf(next)]?.focus()
              }}
            >
              {t(KIND_KEY[item])}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section className="tdm-page">
      <div className="tdm-import">
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json,text/plain,.txt"
          hidden
          onChange={onFile}
        />
        {!importOpen ? (
          <div className="tdm-toolbar-row">
            <Button variant="primary" onClick={openImport}>{t('rulesImportShow')}</Button>
            <Button variant="outline" disabled={importBusy} onClick={() => fileRef.current?.click()}>
              {t('rulesImportFile')}
            </Button>
            <Button variant="outline" onClick={openSettings}>{t('rulesSettings')}</Button>
          </div>
        ) : (
          <>
            <div className="tdm-toolbar-row">
              <h2 className="tdm-section-title">{t('rulesImport')}</h2>
              <Button variant="outline" size="sm" onClick={openSettings}>
                {t('rulesSettings')}
              </Button>
              <Button variant="outline" size="sm" onClick={collapseImport}>
                {t('rulesImportHide')}
              </Button>
            </div>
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
                setKind('')
              }}
              placeholder={t('rulesImportPlaceholder')}
              aria-label={t('rulesImportLabel')}
              rows={3}
            />
            <div className="tdm-read-tools">
              <Button
                variant="primary"
                disabled={importDisabled}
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
            </div>
            {needsKindFirst ? <p className="tdm-muted tdm-import-hint">{t('rulesNeedKind')}</p> : null}
            {pending && (pending.preview.length > 0 || pending.rejected.length > 0 || pending.needsKind) ? (
              <div className="tdm-preview">
                {pending.needsKind ? kindPicker('tdm-rules-kind') : null}
                {pending.preview.length > 0 ? (
                  <ul className="tdm-preview-list">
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
        )}
      </div>

      <div className="tdm-rules-list">
        <div className="tdm-toolbar-row">
          <Input
            className="tdm-field tdm-field--line tdm-grow"
            value={query}
            placeholder={t('rulesSearchPlaceholder')}
            aria-label={t('rulesSearchLabel')}
            onChange={event => setQuery(event.target.value)}
          />
          {sources ? (
            <span className="tdm-muted tdm-rules-count">{t('rulesSourceCount', { count: sources.length })}</span>
          ) : null}
        </div>
        <div className="tdm-tabs-stack">
          <ScrollTabs
            id="tdm-rules-filter"
            label={t('rulesFilter')}
            value={filter}
            onChange={setFilter}
            options={filterOptions}
            level="primary"
          />
          <ScrollTabs
            id="tdm-rules-status"
            label={t('rulesStatus')}
            value={status}
            onChange={setStatus}
            options={statusOptions}
            level="secondary"
          />
        </div>
        {selected.length === 0 ? (
          <div className="tdm-read-tools tdm-test-tools">
            <Button
              size="sm"
              variant="outline"
              disabled={testBusy || actionBusy || visible.length === 0}
              icon={testBusy ? <Spinner size={14} /> : undefined}
              onClick={() => void runTest(visible.map(source => source.id))}
            >
              {testBusy ? t('rulesTesting') : t('rulesTestVisible')}
            </Button>
          </div>
        ) : null}
        {testSummary ? (
          <div className="tdm-read-tools tdm-test-summary">
            <p className="tdm-muted tdm-import-hint">
              {testBusy && testSummary.running > 0
                ? t('rulesTesting')
                : t('rulesTestDone', { ok: testSummary.ok, fail: testSummary.fail, skip: testSummary.skip })}
            </p>
            <Button
              size="sm"
              variant="ghost"
              disabled={testBusy || testSummary.fail === 0}
              onClick={() => setStatus('test-fail')}
            >
              {t('rulesTestShowFail')}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={testBusy || !testResults}
              onClick={clearTestResults}
            >
              {t('rulesTestClear')}
            </Button>
            {unavailableIds.length > 0 ? (
              <Button
                size="sm"
                variant="ghost"
                disabled={testBusy || actionBusy}
                onClick={() => setDeleteIds(unavailableIds)}
              >
                {t('rulesDeleteUnavailable')}
              </Button>
            ) : null}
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
            <div className="tdm-list-head">
              <label className="tdm-select-all">
                <input
                  ref={selectAllRef}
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
                <span>{t('rulesSelectAll')}</span>
              </label>
              {selected.length > 0 ? (
                <>
                  <span className="tdm-muted">{t('rulesSelected', { count: selected.length })}</span>
                  <div className="tdm-read-tools tdm-selection-actions">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={testBusy || actionBusy || orderBusy}
                      icon={testBusy ? <Spinner size={14} /> : undefined}
                      onClick={() => void runTest(selected)}
                    >
                      {testBusy ? t('rulesTesting') : t('rulesTest')}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={actionBusy || testBusy || orderBusy}
                      onClick={() => void runBatch('enable', selected)}
                    >
                      {t('rulesEnableSelected')}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={actionBusy || testBusy || orderBusy}
                      onClick={() => void runBatch('disable', selected)}
                    >
                      {t('rulesDisableSelected')}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={actionBusy || testBusy || orderBusy}
                      onClick={() => void exportSelected(selected)}
                    >
                      {t('rulesExport')}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={actionBusy || testBusy || orderBusy}
                      onClick={() => setDeleteIds(selected)}
                    >
                      {t('delete')}
                    </Button>
                  </div>
                </>
              ) : canReorder ? (
                <span className="tdm-muted">{t('rulesDragHint')}</span>
              ) : null}
            </div>
            <ul className="tdm-row-list">
              {visible.map((source, index) => (
                <SourceRow
                  key={source.id}
                  source={source}
                  index={index}
                  total={visible.length}
                  selected={selected.includes(source.id)}
                  showKind={filter === 'all'}
                  busy={busyIds.has(source.id)}
                  actionsDisabled={actionBusy || testBusy || orderBusy}
                  canReorder={canReorder}
                  reorderDisabled={reorderLocked}
                  dragging={draggingId === source.id}
                  dropEdge={dropTarget?.id === source.id ? dropTarget.edge : null}
                  testState={testResults?.[source.id] || null}
                  onSelect={selectSource}
                  onOpen={openDetail}
                  onToggle={toggle}
                  onDelete={requestDelete}
                  onDiscover={openDiscover}
                  onDragStart={onRowDragStart}
                  onDragEnd={clearDrag}
                  onDragOver={onRowDragOver}
                  onDrop={onRowDrop}
                  onHandleKeyDown={onHandleKeyDown}
                  t={t}
                />
              ))}
            </ul>
          </FadeIn>
        ) : null}
      </div>

      <Modal
        open={settingsOpen}
        onClose={() => { if (!settingsBusy) setSettingsOpen(false) }}
        title={t('rulesSettingsTitle')}
        closeLabel={t('close')}
        footer={(
          <>
            <Button variant="ghost" disabled={settingsBusy} onClick={() => setSettingsOpen(false)}>{t('cancel')}</Button>
            <Button
              variant="primary"
              disabled={settingsBusy}
              icon={settingsBusy ? <Spinner size={14} /> : undefined}
              onClick={() => void saveSettings()}
            >
              {t('rulesSettingsSave')}
            </Button>
          </>
        )}
      >
        <div className="tdm-settings">
          <label className="tdm-settings__row tdm-settings__row--stack">
            <span>{t('settingsTestKeyword')}</span>
            <Input
              className="tdm-field tdm-field--line"
              value={testKeyword}
              placeholder={t('settingsTestKeywordPlaceholder')}
              aria-label={t('settingsTestKeywordLabel')}
              disabled={settingsBusy}
              onChange={event => setTestKeyword(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  void saveSettings()
                }
              }}
            />
            <p className="tdm-muted tdm-settings__hint">{t('settingsTestKeywordHint')}</p>
          </label>
          {settingsError ? <Fault>{settingsError}</Fault> : null}
        </div>
      </Modal>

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
              disabled={importBusy || needsKindFirst}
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
          {needsKindFirst ? <p className="tdm-muted tdm-import-hint">{t('rulesNeedKind')}</p> : null}
          {scriptItems.length > 0 ? (
            <ul className="tdm-preview-list">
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
        onClose={() => {
          detailGen.current += 1
          setDetailLoading(false)
          setDetail(null)
        }}
        title={detail?.summary.name || t('rulesDetail')}
        closeLabel={t('close')}
        footer={(
          <Button variant="ghost" onClick={() => {
            detailGen.current += 1
            setDetailLoading(false)
            setDetail(null)
          }}>{t('close')}</Button>
        )}
      >
        {detail ? (
          <div className="tdm-preview">
            {detail.summary.host || detail.summary.author ? (
              <p className="tdm-muted tdm-detail-meta">
                {[detail.summary.host, detail.summary.author].filter(Boolean).join(' · ')}
              </p>
            ) : null}
            <ScrollTabs
              id="tdm-rules-detail-kind"
              label={t('rulesKindGroup')}
              value={detail.summary.kind}
              onChange={next => void changeKind(detail.summary, next)}
              options={KINDS.map(item => ({ value: item, label: t(KIND_KEY[item]) }))}
              disabled={kindBusy || detailLoading}
              level="primary"
              showLabel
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

const SourceRow = React.memo(function SourceRow({
  source,
  index,
  total,
  selected,
  showKind,
  busy,
  actionsDisabled,
  canReorder,
  reorderDisabled,
  dragging,
  dropEdge,
  testState,
  onSelect,
  onOpen,
  onToggle,
  onDelete,
  onDiscover,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  onHandleKeyDown,
  t
}: {
  source: SourceItem
  index: number
  total: number
  selected: boolean
  showKind: boolean
  busy: boolean
  actionsDisabled: boolean
  canReorder: boolean
  reorderDisabled: boolean
  dragging: boolean
  dropEdge: DropEdge | null
  testState: SourceTestStatus | SourceTestResult | null
  onSelect: (id: string, selected: boolean) => void
  onOpen: (source: SourceItem) => void
  onToggle: (source: SourceItem, enabled: boolean) => void
  onDelete: (id: string) => void
  onDiscover: (source: SourceItem) => void
  onDragStart: (event: React.DragEvent<HTMLButtonElement>, id: string) => void
  onDragEnd: () => void
  onDragOver: (event: React.DragEvent<HTMLLIElement>, id: string) => void
  onDrop: (event: React.DragEvent<HTMLLIElement>, id: string) => void
  onHandleKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>, id: string) => void
  t: (key: string, vars?: Record<string, string | number>) => string
}) {
  const preview = useRowDragPreview('tdm-source-row-drag-preview')
  const meta = [source.host, source.author].filter(Boolean).join(' · ')
  const testStatus = !testState ? null : typeof testState === 'string' ? testState : testState.status
  const testMessage = testState && typeof testState === 'object' ? testState.message : undefined
  const testHits = testState && typeof testState === 'object' ? testState.hits : undefined
  const testLabel = testStatus === 'running'
    ? t('rulesTestRunning')
    : testStatus === 'ok'
      ? t('rulesTestOk')
      : testStatus === 'fail'
        ? t('rulesTestFail')
        : testStatus === 'skip'
          ? t('rulesTestSkip')
          : null
  return (
    <li
      className={source.enabled ? 'tdm-source-row' : 'tdm-source-row tdm-source-row--off'}
      data-row-key={source.id}
      data-dragging={dragging || undefined}
      data-drop-edge={dropEdge || undefined}
      onDragOver={event => onDragOver(event, source.id)}
      onDrop={event => onDrop(event, source.id)}
    >
      {canReorder ? (
        <Tooltip label={t('rulesDragHint')} portal>
          <DragHandle
            label={t('rulesDragNamed', { name: source.name }) + ` · ${index + 1}/${total}`}
            title={t('rulesDrag')}
            description={t('rulesDragHint')}
            disabled={actionsDisabled || reorderDisabled}
            onDragStart={event => {
              onDragStart(event, source.id)
              const row = event.currentTarget.closest('[data-row-key]')
              if (row instanceof HTMLElement) preview.start(event, row)
            }}
            onDragEnd={() => {
              preview.clear()
              onDragEnd()
            }}
            onKeyDown={event => onHandleKeyDown(event, source.id)}
          />
        </Tooltip>
      ) : null}
      <input
        className="tdm-check"
        type="checkbox"
        checked={selected}
        aria-label={t('rulesSelect', { name: source.name })}
        onChange={event => onSelect(source.id, event.target.checked)}
      />
      <div className="tdm-source-row__main">
        <button type="button" className="tdm-text-button" onClick={() => void onOpen(source)}>
          {source.name}
        </button>
        {meta ? <div className="tdm-source-row__meta">{meta}</div> : null}
        {testMessage ? <div className="tdm-source-row__meta tdm-source-row__test-msg">{testMessage}</div> : null}
      </div>
      <div className="tdm-source-row__tags">
        {showKind ? <span className="tdm-tag">{t(KIND_KEY[source.kind])}</span> : null}
        {source.hasScript ? <span className="tdm-tag">{t('rulesHasScript')}</span> : null}
        {source.browserRequired ? <span className="tdm-tag tdm-tag--warn">{t('rulesUnsupported')}</span> : null}
        {testLabel ? (
          <span
            className={
              testStatus === 'ok'
                ? 'tdm-tag tdm-tag--ok'
                : testStatus === 'fail'
                  ? 'tdm-tag tdm-tag--error'
                  : testStatus === 'running'
                    ? 'tdm-tag tdm-tag--busy'
                    : 'tdm-tag'
            }
            title={testHits != null ? `${testHits}` : testMessage}
          >
            {testStatus === 'running' ? <Spinner size={12} /> : null}
            {testLabel}
            {testStatus === 'ok' && testHits != null ? ` ${testHits}` : null}
          </span>
        ) : null}
      </div>
      <div className="tdm-source-row__actions">
        {source.enabled && !source.browserRequired ? (
          <Button size="sm" variant="ghost" onClick={() => onDiscover(source)}>
            {t('rulesGoDiscover')}
          </Button>
        ) : null}
        <Switch
          checked={source.enabled}
          disabled={busy || actionsDisabled}
          label={`${t(source.enabled ? 'rulesEnabled' : 'rulesDisabled')} ${source.name}`}
          onChange={enabled => void onToggle(source, enabled)}
        />
        <IconButton
          variant="ghost"
          label={t('rulesDeleteNamed', { name: source.name })}
          disabled={actionsDisabled}
          icon={<IconTrashOutlineRegular size={14} />}
          onClick={() => onDelete(source.id)}
        />
      </div>
    </li>
  )
})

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
