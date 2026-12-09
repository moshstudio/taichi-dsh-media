import React from 'react'
import { useUnactivate } from 'react-activation'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import { readMangaProgress, writeMangaProgress } from '../session-cache.ts'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { FadeIn, Fault, StateView } from '../ui.tsx'
import { ReaderChrome, type ReaderPanel } from '../reader/chrome.tsx'
import { MangaPagePanel } from '../reader/panels.tsx'
import { useNarrowReader } from '../reader/use-narrow.ts'

export function MangaReader({
  shell,
  work,
  chapters,
  index,
  from
}: {
  shell: Shell
  work: Work
  chapters: Chapter[]
  index: number
  from: PrimaryView
}) {
  const { t } = useLocale()
  const narrow = useNarrowReader()
  const chapter = chapters[index]
  const nextChapter = chapters[index + 1]
  const articleRef = React.useRef<HTMLElement>(null)
  const pageIndexRef = React.useRef(0)
  const chapterUrl = chapter?.url || ''
  const [items, setItems] = React.useState<string[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [broken, setBroken] = React.useState<Record<number, boolean>>({})
  const [retries, setRetries] = React.useState<Record<number, number>>({})
  const [pageIndex, setPageIndex] = React.useState(0)
  const [panel, setPanel] = React.useState<ReaderPanel>(null)
  const chapterTitle = chapter?.name || work.name
  pageIndexRef.current = pageIndex

  const persistPage = React.useCallback(() => {
    if (!chapterUrl) return
    writeMangaProgress(work.sourceId, work.url, chapterUrl, { pageIndex: pageIndexRef.current })
  }, [work.sourceId, work.url, chapterUrl])

  React.useEffect(() => {
    if (!chapter) return
    let cancelled = false
    const saved = readMangaProgress(work.sourceId, work.url, chapter.url)?.pageIndex || 0
    setItems(null)
    setError(null)
    setBroken({})
    setRetries({})
    setPageIndex(saved)
    pageIndexRef.current = saved
    setPanel(null)
    api<{ items: string[] }>('/content', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then(body => {
      if (!cancelled) setItems(body.items || [])
    }).catch(err => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err))
    })
    api('/library', {
      method: 'POST',
      body: JSON.stringify({
        action: 'open',
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {})
    return () => {
      cancelled = true
      persistPage()
    }
  }, [work, chapter, persistPage])

  React.useEffect(() => {
    const root = articleRef.current?.querySelector('.tdm-or-page')
    if (!(root instanceof HTMLElement)) return
    if (!items || items.length === 0) {
      root.scrollTop = 0
      return
    }
    const target = Math.min(pageIndexRef.current, items.length - 1)
    const node = root.querySelector(`[data-manga-page="${target}"]`)
    if (node instanceof HTMLElement) {
      node.scrollIntoView({ block: 'start' })
    } else {
      root.scrollTop = 0
    }
  }, [chapterUrl, items])

  React.useEffect(() => {
    const root = articleRef.current?.querySelector('.tdm-or-page')
    const flow = articleRef.current?.querySelector('.tdm-manga-flow')
    if (!(root instanceof HTMLElement) || !flow || !items || items.length === 0) return
    const pages = flow.querySelectorAll<HTMLElement>('[data-manga-page]')
    if (pages.length === 0) return
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]
      if (!visible) return
      const next = Number((visible.target as HTMLElement).dataset.mangaPage)
      if (!Number.isNaN(next)) setPageIndex(next)
    }, { root, threshold: [0.35, 0.6] })
    pages.forEach(page => observer.observe(page))
    return () => observer.disconnect()
  }, [items, broken, retries])

  useUnactivate(() => {
    persistPage()
    setPanel(null)
  })

  React.useEffect(() => () => { persistPage() }, [persistPage])

  const shift = React.useCallback((delta: number) => {
    const next = index + delta
    if (!chapters[next]) return
    persistPage()
    setPanel(null)
    shell.openChapter(work, chapters, next, from)
  }, [index, chapters, shell, work, from, persistPage])

  const jumpTo = React.useCallback((next: number) => {
    setPanel(null)
    if (next === index) return
    persistPage()
    shell.openChapter(work, chapters, next, from)
  }, [index, chapters, shell, work, from, persistPage])

  const jumpToPage = React.useCallback((nextPage: number) => {
    const root = articleRef.current?.querySelector('.tdm-or-page')
    if (!(root instanceof HTMLElement)) return
    const total = items?.length || 0
    if (total <= 0) return
    const target = Math.min(total - 1, Math.max(0, nextPage))
    setPageIndex(target)
    pageIndexRef.current = target
    const node = root.querySelector(`[data-manga-page="${target}"]`)
    if (node instanceof HTMLElement) {
      node.scrollIntoView({ block: 'start' })
    }
    setPanel(null)
  }, [items])

  function retry(imageIndex: number) {
    setBroken(current => ({ ...current, [imageIndex]: false }))
    setRetries(current => ({ ...current, [imageIndex]: (current[imageIndex] || 0) + 1 }))
  }

  const togglePanel = React.useCallback((name: Exclude<ReaderPanel, null>) => {
    setPanel(current => current === name ? null : name)
  }, [])

  return (
    <article
      ref={articleRef}
      className="tdm-or-shell"
      data-narrow={narrow ? 'true' : 'false'}
      data-chrome="true"
      data-panel={panel || ''}
    >
      <ReaderChrome
        title={chapterTitle}
        chapters={chapters}
        index={index}
        kind="manga"
        prevLabel={t('mangaPrev')}
        nextLabel={t('mangaNext')}
        tocLabel={t('catalogToc')}
        settingsLabel={t('mangaPageTool')}
        settingsTitle={t('mangaPageJump')}
        settingsCloseLabel={t('mangaPageClose')}
        settingsContent={(
          <MangaPagePanel
            pageIndex={pageIndex}
            pageCount={items?.length || 0}
            onJump={jumpToPage}
          />
        )}
        panel={panel}
        onBack={() => shell.back()}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
        onToggleToc={() => togglePanel('toc')}
        onToggleSettings={() => togglePanel('settings')}
        onClosePanel={() => setPanel(null)}
        onJump={jumpTo}
      />
      <div className="tdm-or-page tdm-or-page--wide">
        {items && items.length > 0 ? (
          <div className="tdm-manga-pager" aria-live="polite">
            <span>{t('mangaPage', { current: pageIndex + 1, total: items.length })}</span>
          </div>
        ) : null}
        {error ? <Fault>{error}</Fault> : null}
        {items === null && !error ? <StateView tone="loading" label={t('mangaLoading')} /> : null}
        {items && items.length === 0 ? <StateView tone="empty" label={t('mangaEmpty')} /> : null}
        {items && items.length > 0 ? (
          <FadeIn>
            <div className="tdm-manga-flow">
              {items.map((src, imageIndex) => (
                broken[imageIndex] ? (
                  <div key={`${src}-${imageIndex}`} className="tdm-manga-fail" data-manga-page={imageIndex}>
                    <StateView
                      tone="error"
                      label={t('mangaImageFailed', { index: imageIndex + 1 })}
                      layout="inline"
                    />
                    <Button variant="outline" size="sm" onClick={() => retry(imageIndex)}>
                      {t('mangaRetry')}
                    </Button>
                  </div>
                ) : (
                  <img
                    key={`${src}-${retries[imageIndex] || 0}`}
                    data-manga-page={imageIndex}
                    alt=""
                    src={src}
                    onError={() => setBroken(current => ({ ...current, [imageIndex]: true }))}
                  />
                )
              ))}
            </div>
            <section className="tdm-chapter-bridge" aria-label={t('mangaNext')}>
              <p className="tdm-muted">{chapterTitle}</p>
              {nextChapter ? <p className="tdm-row__title">{nextChapter.name}</p> : <p className="tdm-muted">{t('mangaEnd')}</p>}
              {nextChapter ? (
                <Button variant="primary" onClick={() => shift(1)}>{t('mangaNext')}</Button>
              ) : null}
            </section>
          </FadeIn>
        ) : null}
      </div>
    </article>
  )
}
