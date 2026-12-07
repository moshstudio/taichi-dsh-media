import React from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { ChapterNav, FadeIn, Fault, readerSurfaceClass, StateView } from '../ui.tsx'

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
  const chapter = chapters[index]
  const nextChapter = chapters[index + 1]
  const articleRef = React.useRef<HTMLElement>(null)
  const [items, setItems] = React.useState<string[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [broken, setBroken] = React.useState<Record<number, boolean>>({})
  const [retries, setRetries] = React.useState<Record<number, number>>({})
  const [pageIndex, setPageIndex] = React.useState(0)

  React.useEffect(() => {
    if (!chapter) return
    let cancelled = false
    setItems(null)
    setError(null)
    setBroken({})
    setRetries({})
    setPageIndex(0)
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
    const root = articleRef.current?.closest('.tdm-page-slot')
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

  function shift(delta: number) {
    const next = index + delta
    if (!chapters[next]) return
    shell.openChapter(work, chapters, next, from)
  }

  function retry(imageIndex: number) {
    setBroken(current => ({ ...current, [imageIndex]: false }))
    setRetries(current => ({ ...current, [imageIndex]: (current[imageIndex] || 0) + 1 }))
  }

  return (
    <article ref={articleRef} className="tdm-page tdm-page--manga">
      <div className={readerSurfaceClass(shell.settings.readingBackground)}>
        {items && items.length > 0 ? (
          <div className="tdm-manga-pager" aria-live="polite">
            <span>{t('mangaPage', { current: pageIndex + 1, total: items.length })}</span>
          </div>
        ) : null}
        <h2 className="tdm-immerse-title">{chapter?.name || work.name}</h2>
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
              <p className="tdm-muted">{chapter?.name || work.name}</p>
              {nextChapter ? <p className="tdm-row__title">{nextChapter.name}</p> : <p className="tdm-muted">{t('mangaEnd')}</p>}
              {nextChapter ? (
                <Button variant="primary" onClick={() => shift(1)}>{t('mangaNext')}</Button>
              ) : null}
            </section>
          </FadeIn>
        ) : null}
      </div>
      <ChapterNav
        index={index}
        total={chapters.length}
        prevLabel={t('mangaPrev')}
        nextLabel={t('mangaNext')}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
      />
    </article>
  )
}
