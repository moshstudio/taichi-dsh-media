import React from 'react'

type MediaKind = 'manga' | 'novel' | 'video' | 'audio'

type SourceItem = {
  id: string
  name: string
  kind: MediaKind
  enabled: boolean
  host: string
  author: string
  hasScript: boolean
  browserRequired: boolean
}

type ImportPreview = {
  name: string
  kind: MediaKind | null
  host: string
  author: string
  hasScript: boolean
  browserRequired: boolean
}

type ImportRejection = { name: string, reason: string }

type ImportResponse = {
  needsConfirm: boolean
  needsKind: boolean
  rejected: ImportRejection[]
  preview: ImportPreview[]
  saved: SourceItem[]
  sources: SourceItem[]
  error?: string
}

type PanelProps = {
  service?: unknown
  entry?: unknown
  conversation?: React.ReactNode
}

const KINDS: MediaKind[] = ['manga', 'novel', 'video', 'audio']
const KIND_LABEL: Record<MediaKind, string> = {
  manga: '漫画',
  novel: '小说',
  video: '影视',
  audio: '音频'
}

async function readJson<T>(response: Response): Promise<T & { error?: string }> {
  const body = await response.json() as T & { error?: string }
  if (!response.ok || body.error) throw new Error(body.error || `请求失败（${response.status}）`)
  return body
}

function BusinessPanel(_props: PanelProps) {
  const [sources, setSources] = React.useState<SourceItem[] | null>(null)
  const [filter, setFilter] = React.useState<MediaKind | 'all'>('all')
  const [text, setText] = React.useState('')
  const [kind, setKind] = React.useState<MediaKind | ''>('')
  const [pending, setPending] = React.useState<ImportResponse | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)

  const reload = React.useCallback(() => {
    let cancelled = false
    fetch('/api/taichi-dsh-media/sources', { cache: 'no-store' })
      .then(response => readJson<{ sources?: SourceItem[] }>(response))
      .then(body => {
        if (!cancelled) {
          setSources(Array.isArray(body.sources) ? body.sources : [])
          setError(null)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setSources([])
          setError(err instanceof Error ? err.message : String(err))
        }
      })
    return () => { cancelled = true }
  }, [])

  React.useEffect(() => reload(), [reload])

  async function submitImport(confirmed: boolean) {
    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      const body = await readJson<ImportResponse>(await fetch('/api/taichi-dsh-media/sources/import', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text, kind: kind || undefined, confirmed })
      }))
      const waiting = body.needsConfirm || body.needsKind
      setPending(waiting ? body : null)
      if (body.saved.length > 0) {
        setSources(body.sources)
        setText('')
        setNotice(`已导入 ${body.saved.length} 条规则。`)
      } else if (!waiting && body.rejected.length === 0) {
        setNotice('没有新的规则被保存。')
      }
      if (!waiting && body.rejected.length > 0) {
        setError(body.rejected.map(item => `${item.name}：${item.reason}`).join(' '))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  async function toggle(source: SourceItem) {
    setBusy(true)
    setError(null)
    try {
      const body = await readJson<{ sources: SourceItem[] }>(await fetch('/api/taichi-dsh-media/sources/enabled', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: source.id, enabled: !source.enabled })
      }))
      setSources(body.sources)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  const visible = (sources ?? []).filter(source => filter === 'all' || source.kind === filter)
  const needsChoice = pending?.needsKind || pending?.needsConfirm

  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      minHeight: 0,
      boxSizing: 'border-box',
      padding: '20px 24px',
      gap: 16,
      overflow: 'auto'
    }}>
      <header data-dsh-workbench-toolbar="" style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: 12,
        flexWrap: 'wrap'
      }}>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>多阅</h1>
          <p style={{ margin: '6px 0 0', opacity: 0.72, fontSize: 13 }}>
            导入 any-reader / 亦搜规则。图集和壁纸与漫画同属一类。
          </p>
        </div>
      </header>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
        <h2 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>导入</h2>
        <textarea
          value={text}
          onChange={event => { setText(event.target.value); setPending(null) }}
          placeholder="粘贴亦搜 JSON、JSON 数组或 eso:// 规则"
          aria-label="规则文本"
          style={{
            width: '100%',
            minHeight: 120,
            boxSizing: 'border-box',
            resize: 'vertical',
            padding: 10,
            font: 'inherit'
          }}
        />
        {needsChoice ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {pending?.needsKind ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="规则类型">
                {KINDS.map(item => (
                  <button key={item} type="button" aria-pressed={kind === item} disabled={busy} onClick={() => setKind(item)}>
                    {KIND_LABEL[item]}
                  </button>
                ))}
              </div>
            ) : null}
            {pending?.needsConfirm ? (
              <p style={{ margin: 0 }}>
                这些规则里的脚本会在本机执行，并能发起网络请求。确认后才会保存。
              </p>
            ) : null}
            {pending && pending.preview.length > 0 ? (
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {pending.preview.map((item, index) => (
                  <li key={`${item.name}-${index}`}>{item.name}{item.kind ? ` · ${KIND_LABEL[item.kind]}` : ' · 待选类型'}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            disabled={busy || text.trim() === '' || (pending?.needsKind === true && kind === '')}
            onClick={() => submitImport(pending?.needsConfirm === true)}
          >
            {pending?.needsConfirm ? '确认并导入' : '导入'}
          </button>
        </div>
        {pending && pending.rejected.length > 0 ? (
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--dsh-color-danger, #c23)' }}>
            {pending.rejected.map((item, index) => (
              <li key={`${item.name}-${index}`}>{item.name}：{item.reason}</li>
            ))}
          </ul>
        ) : null}
        {error ? <p style={{ margin: 0, color: 'var(--dsh-color-danger, #c23)' }}>{error}</p> : null}
        {notice ? <p style={{ margin: 0 }}>{notice}</p> : null}
      </section>

      <section style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <h2 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>源</h2>
          <div role="group" aria-label="按类型筛选" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>全部</button>
            {KINDS.map(item => (
              <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {KIND_LABEL[item]}
              </button>
            ))}
          </div>
        </div>
        {sources === null ? (
          <p style={{ margin: 0, opacity: 0.72 }}>正在加载源列表…</p>
        ) : visible.length === 0 ? (
          <p style={{ margin: 0, opacity: 0.72 }}>
            {sources.length === 0 ? '还没有导入任何源。' : '这一类还没有源。'}
          </p>
        ) : (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {visible.map(source => (
              <li key={source.id} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', minWidth: 0 }}>
                <span style={{ fontWeight: 600, minWidth: 0, overflowWrap: 'anywhere' }}>{source.name}</span>
                <span style={{ opacity: 0.72 }}>{KIND_LABEL[source.kind]}</span>
                {source.author ? <span style={{ opacity: 0.72, overflowWrap: 'anywhere' }}>{source.author}</span> : null}
                {source.browserRequired ? <span>当前不支持</span> : null}
                {!source.enabled ? <span style={{ opacity: 0.72 }}>已停用</span> : null}
                <button type="button" disabled={busy} aria-pressed={source.enabled} onClick={() => toggle(source)}>
                  {source.enabled ? '停用' : '启用'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export const inject = ['desktopWorkbenches']

export function apply(ctx: {
  effect: (factory: () => (() => void) | void) => void
  desktopWorkbenches: {
    register: (
      options: {
        title: string
        description?: string
        customFrame?: boolean
        headerLayout?: 'default' | 'compact'
      },
      panel: (props: PanelProps) => React.ReactNode
    ) => () => void
  }
}) {
  ctx.effect(() => ctx.desktopWorkbenches.register({
    title: '多阅',
    description: '导入 any-reader / 亦搜规则。漫画、图集和壁纸为同一类，另有小说、影视与音频。',
    customFrame: true,
    headerLayout: 'compact'
  }, BusinessPanel))
}
