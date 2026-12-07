import React from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { CONTENT_WIDTH, FONT_PX, LINE_HEIGHT } from '../types.ts'
import { FadeIn, Fault, StateView } from '../ui.tsx'
import { DesktopRail, type ReaderAction } from '../reader/desktop-rail.tsx'
import { MobileChrome } from '../reader/mobile-chrome.tsx'
import { SettingsPanel, TocPanel } from '../reader/panels.tsx'
import { useNarrowReader } from '../reader/use-narrow.ts'

type PanelName = 'toc' | 'settings'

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
  const narrow = useNarrowReader(CONTENT_WIDTH[shell.settings.contentWidth])
  const rootRef = React.useRef<HTMLElement>(null)
  const scrollMemory = React.useRef(0)
  const chapter = chapters[index]
  const [items, setItems] = React.useState<string[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [panel, setPanel] = React.useState<PanelName | null>(null)
  const [chromeOpen, setChromeOpen] = React.useState(false)
  const [favorited, setFavorited] = React.useState(false)
  const [showTop, setShowTop] = React.useState(false)
  const [drawerBox, setDrawerBox] = React.useState({ top: 0, left: 0, width: 0, height: 0 })
  const night = shell.settings.readingBackground === 'dark'
  const dayPaper = React.useRef<'default' | 'soft'>(
    shell.settings.readingBackground === 'soft' ? 'soft' : 'default'
  )
  if (!night) {
    dayPaper.current = shell.settings.readingBackground === 'soft' ? 'soft' : 'default'
  }

  React.useEffect(() => {
    shell.setNovelChromeOpen(!narrow || chromeOpen || panel !== null)
  }, [narrow, chromeOpen, panel, shell])

  React.useEffect(() => () => {
    shell.setNovelChromeOpen(false)
  }, [shell])

  React.useEffect(() => {
    let cancelled = false
    api<{ favorites: Work[] }>('/library')
      .then(body => {
        if (cancelled) return
        setFavorited((body.favorites || []).some(item => item.sourceId === work.sourceId && item.url === work.url))
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [work.sourceId, work.url])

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
    const scroller = scrollerOf(rootRef.current)
    if (!scroller) return
    scroller.scrollTop = 0
    scrollMemory.current = 0
    setShowTop(false)
    const onScroll = () => {
      scrollMemory.current = scroller.scrollTop
      setShowTop(scroller.scrollTop > 320)
    }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [chapter?.url])

  React.useEffect(() => {
    if (!items || scrollMemory.current <= 0) return
    const scroller = scrollerOf(rootRef.current)
    if (scroller) scroller.scrollTop = scrollMemory.current
  }, [items])

  React.useLayoutEffect(() => {
    if (!narrow || !panel) return
    const slot = rootRef.current?.closest('.tdm-page-slot')
    if (!(slot instanceof HTMLElement)) return
    const update = () => {
      const rect = slot.getBoundingClientRect()
      setDrawerBox({ top: rect.top, left: rect.left, width: rect.width, height: rect.height })
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(slot)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [narrow, panel])

  function shift(delta: number) {
    const next = index + delta
    if (!chapters[next]) return
    setPanel(null)
    shell.openChapter(work, chapters, next, from)
  }

  function scrollByPage(direction: 1 | -1) {
    const scroller = scrollerOf(rootRef.current)
    if (!scroller) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scroller.scrollBy({ top: direction * scroller.clientHeight * 0.86, behavior: reduce ? 'auto' : 'smooth' })
  }

  function scrollEdge(edge: 'top' | 'bottom') {
    const scroller = scrollerOf(rootRef.current)
    if (!scroller) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scroller.scrollTo({
      top: edge === 'top' ? 0 : scroller.scrollHeight,
      behavior: reduce ? 'auto' : 'smooth'
    })
  }

  function togglePanel(name: PanelName) {
    setPanel(current => current === name ? null : name)
    setChromeOpen(true)
  }

  async function toggleFavorite() {
    const next = !favorited
    setFavorited(next)
    try {
      if (next) {
        await api('/library', {
          method: 'POST',
          body: JSON.stringify({ action: 'favorite', entry: work })
        })
      } else {
        await api('/library', {
          method: 'POST',
          body: JSON.stringify({ action: 'unfavorite', sourceId: work.sourceId, url: work.url })
        })
      }
    } catch {
      setFavorited(!next)
    }
  }

  function toggleNight() {
    void shell.updateSettings({
      readingBackground: night ? dayPaper.current : 'dark'
    })
  }

  function onRail(action: ReaderAction) {
    if (action === 'toc') togglePanel('toc')
    else if (action === 'settings') togglePanel('settings')
    else if (action === 'detail') shell.back()
    else if (action === 'shelf') void toggleFavorite()
    else if (action === 'night') toggleNight()
    else scrollEdge('top')
  }

  function onContentClick() {
    if (!narrow) return
    const selection = window.getSelection()
    if (selection && !selection.isCollapsed) return
    if (panel) {
      setPanel(null)
      setChromeOpen(false)
      return
    }
    setChromeOpen(current => !current)
  }

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target
      if (target instanceof HTMLElement && target.closest('input, textarea, [contenteditable="true"]')) return
      if (event.key === ' ' || event.key === 'PageDown') {
        event.preventDefault()
        scrollByPage(1)
      } else if (event.key === 'PageUp') {
        event.preventDefault()
        scrollByPage(-1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        shift(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        shift(1)
      } else if (event.key === 'Escape' && panel) {
        event.preventDefault()
        setPanel(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel, index, chapters, work, from])

  const chapterTitle = chapter?.name || work.name
  const columnStyle: React.CSSProperties = {
    fontSize: FONT_PX[shell.settings.fontSize],
    lineHeight: LINE_HEIGHT[shell.settings.lineHeight]
  }

  const panelBody = panel === 'toc'
    ? <TocPanel chapters={chapters} index={index} onJump={next => { setPanel(null); if (next !== index) shell.openChapter(work, chapters, next, from) }} />
    : panel === 'settings'
      ? <SettingsPanel shell={shell} />
      : null

  return (
    <article
      ref={rootRef}
      className="tdm-or-shell"
      data-paper={shell.settings.readingBackground}
      data-narrow={narrow ? 'true' : 'false'}
      data-chrome={narrow && chromeOpen && !panel ? 'true' : 'false'}
      data-panel={panel || ''}
      style={{ ['--tdm-frame' as string]: `${CONTENT_WIDTH[shell.settings.contentWidth]}px` }}
    >
      {narrow ? null : (
        <DesktopRail
          active={panel}
          favorited={favorited}
          night={night}
          showTop={showTop}
          onAction={onRail}
        />
      )}
      {narrow || !panel ? null : (
        <>
          <button
            type="button"
            className="tdm-qd-backdrop"
            aria-label={panel === 'toc' ? t('novelTocClose') : t('novelSettingsClose')}
            onClick={() => setPanel(null)}
          />
          <section
            className={panel === 'toc' ? 'tdm-qd-drawer tdm-qd-drawer--toc' : 'tdm-qd-drawer tdm-qd-drawer--settings'}
            aria-label={panel === 'toc' ? t('novelToc') : t('novelSettings')}
          >
            <header className="tdm-or-workspace__head">
              <h2 className="tdm-section-title">{panel === 'toc' ? t('novelToc') : t('novelSettings')}</h2>
              <Button variant="ghost" size="sm" onClick={() => setPanel(null)}>
                {panel === 'toc' ? t('novelTocClose') : t('novelSettingsClose')}
              </Button>
            </header>
            {panelBody}
          </section>
        </>
      )}
      <div className="tdm-or-page" onClick={onContentClick}>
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
              <div className="tdm-qd-chapter-nav" onClick={event => event.stopPropagation()}>
                <button
                  type="button"
                  className="tdm-qd-chapter-nav__btn"
                  disabled={index <= 0}
                  onClick={() => shift(-1)}
                >
                  {t('novelPrev')}
                </button>
                <button
                  type="button"
                  className="tdm-qd-chapter-nav__btn"
                  disabled={index >= chapters.length - 1}
                  onClick={() => shift(1)}
                >
                  {t('novelNext')}
                </button>
              </div>
            </div>
          </FadeIn>
        ) : null}
      </div>
      {narrow && chromeOpen && !panel ? (
        <MobileChrome
          index={index}
          total={chapters.length}
          onToc={() => togglePanel('toc')}
          onSettings={() => togglePanel('settings')}
          onPrev={() => shift(-1)}
          onNext={() => shift(1)}
        />
      ) : null}
      {narrow && panel ? (
        <>
          <button
            type="button"
            className="tdm-or-backdrop"
            style={fixedBox(drawerBox)}
            aria-label={panel === 'toc' ? t('novelTocClose') : t('novelSettingsClose')}
            onClick={() => setPanel(null)}
          />
          <section
            className="tdm-or-drawer"
            style={fixedBox(drawerBox, { width: Math.min(360, drawerBox.width || 360) })}
            aria-label={panel === 'toc' ? t('novelToc') : t('novelSettings')}
          >
            <header className="tdm-or-workspace__head">
              <h2 className="tdm-section-title">{panel === 'toc' ? t('novelToc') : t('novelSettings')}</h2>
              <Button variant="ghost" size="sm" onClick={() => setPanel(null)}>
                {panel === 'toc' ? t('novelTocClose') : t('novelSettingsClose')}
              </Button>
            </header>
            {panelBody}
          </section>
        </>
      ) : null}
    </article>
  )
}

function scrollerOf(node: HTMLElement | null): HTMLElement | null {
  const page = node?.querySelector('.tdm-or-page')
  if (page instanceof HTMLElement) return page
  const scroller = node?.closest('.tdm-page-slot')
  return scroller instanceof HTMLElement ? scroller : null
}

function fixedBox(
  box: { top: number, left: number, width: number, height: number },
  extra?: React.CSSProperties
): React.CSSProperties {
  return {
    position: 'fixed',
    top: box.top,
    left: box.left,
    width: box.width,
    height: box.height,
    ...extra
  }
}
