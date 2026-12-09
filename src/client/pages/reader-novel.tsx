import React from 'react'
import { useUnactivate } from 'react-activation'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import { readNovelProgress, writeNovelProgress } from '../session-cache.ts'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { CONTENT_WIDTH, FONT_PX, LINE_HEIGHT } from '../types.ts'
import { FadeIn, Fault, StateView } from '../ui.tsx'
import { ReaderChrome, type ReaderPanel } from '../reader/chrome.tsx'
import { NovelSettingsPanel } from '../reader/panels.tsx'
import { useNarrowReader } from '../reader/use-narrow.ts'

export function NovelReader({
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
  const rootRef = React.useRef<HTMLElement>(null)
  const scrollMemory = React.useRef(0)
  const chapter = chapters[index]
  const chapterUrl = chapter?.url || ''
  const [items, setItems] = React.useState<string[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [panel, setPanel] = React.useState<ReaderPanel>(null)
  const chapterTitle = chapter?.name || work.name
  const paper = shell.settings.readingBackground
  const shellStyle: React.CSSProperties = narrow
    ? {}
    : { ['--tdm-frame' as string]: `${CONTENT_WIDTH[shell.settings.contentWidth]}px` }
  const columnStyle: React.CSSProperties = {
    fontSize: FONT_PX[shell.settings.fontSize],
    lineHeight: LINE_HEIGHT[shell.settings.lineHeight]
  }
  const togglePanel = React.useCallback((name: Exclude<ReaderPanel, null>) => {
    setPanel(current => current === name ? null : name)
  }, [])

  const persistScroll = React.useCallback(() => {
    if (!chapterUrl) return
    writeNovelProgress(work.sourceId, work.url, chapterUrl, { scrollTop: scrollMemory.current })
  }, [work.sourceId, work.url, chapterUrl])

  React.useEffect(() => {
    if (!chapter) return
    let cancelled = false
    setItems(null)
    setError(null)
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
    return () => { cancelled = true }
  }, [work, chapter])

  React.useEffect(() => {
    const saved = chapterUrl
      ? readNovelProgress(work.sourceId, work.url, chapterUrl)?.scrollTop || 0
      : 0
    scrollMemory.current = saved
    const scroller = scrollerOf(rootRef.current)
    if (!scroller) return
    scroller.scrollTop = saved
    const onScroll = () => {
      scrollMemory.current = scroller.scrollTop
    }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      persistScroll()
      scroller.removeEventListener('scroll', onScroll)
    }
  }, [chapterUrl, work.sourceId, work.url, persistScroll])

  React.useEffect(() => {
    if (!items) return
    const scroller = scrollerOf(rootRef.current)
    if (!scroller) return
    if (scrollMemory.current > 0) scroller.scrollTop = scrollMemory.current
  }, [items])

  useUnactivate(() => {
    persistScroll()
    setPanel(null)
  })

  React.useEffect(() => () => { persistScroll() }, [persistScroll])

  const shift = React.useCallback((delta: number) => {
    const next = index + delta
    if (!chapters[next]) return
    persistScroll()
    setPanel(null)
    shell.openChapter(work, chapters, next, from)
  }, [index, chapters, shell, work, from, persistScroll])

  const jumpTo = React.useCallback((next: number) => {
    setPanel(null)
    if (next === index) return
    persistScroll()
    shell.openChapter(work, chapters, next, from)
  }, [index, chapters, shell, work, from, persistScroll])

  return (
    <article
      ref={rootRef}
      className="tdm-or-shell"
      data-narrow={narrow ? 'true' : 'false'}
      data-chrome="true"
      data-panel={panel || ''}
      data-paper={paper}
      style={shellStyle}
    >
      <ReaderChrome
        title={chapterTitle}
        chapters={chapters}
        index={index}
        kind="novel"
        prevLabel={t('novelPrev')}
        nextLabel={t('novelNext')}
        settingsContent={<NovelSettingsPanel shell={shell} />}
        panel={panel}
        onBack={() => shell.back()}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
        onToggleToc={() => togglePanel('toc')}
        onToggleSettings={() => togglePanel('settings')}
        onClosePanel={() => setPanel(null)}
        onJump={jumpTo}
      />
      <div className="tdm-or-page">
        {error ? <Fault>{error}</Fault> : null}
        {items === null && !error ? <StateView tone="loading" label={t('novelLoading')} /> : null}
        {items && items.length === 0 ? <StateView tone="empty" label={t('novelEmpty')} /> : null}
        {items && items.length > 0 ? (
          <FadeIn>
            <div className="tdm-or-column" style={columnStyle}>
              <h2 className="tdm-novel-title">{chapterTitle}</h2>
              <div className="tdm-novel-body">
                {items.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>
            </div>
          </FadeIn>
        ) : null}
      </div>
    </article>
  )
}

function scrollerOf(node: HTMLElement | null): HTMLElement | null {
  const page = node?.querySelector('.tdm-or-page')
  if (page instanceof HTMLElement) return page
  const scroller = node?.closest('.tdm-page-slot')
  return scroller instanceof HTMLElement ? scroller : null
}
