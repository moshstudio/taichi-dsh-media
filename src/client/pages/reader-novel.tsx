import React from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, FontSize, PrimaryView, ReadingBackground, Shell, Work } from '../types.ts'
import { FONT_PX } from '../types.ts'
import { ChapterNav, FadeIn, Fault, FixedTabs, StateView } from '../ui.tsx'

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
  const chapter = chapters[index]
  const articleRef = React.useRef<HTMLElement>(null)
  const scrollMemory = React.useRef(0)
  const [items, setItems] = React.useState<string[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)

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
    const scroller = articleRef.current?.closest('.tdm-page-slot')
    if (!(scroller instanceof HTMLElement)) return
    scroller.scrollTop = 0
    scrollMemory.current = 0
    const onScroll = () => { scrollMemory.current = scroller.scrollTop }
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [chapter?.url])

  React.useEffect(() => {
    if (!items || scrollMemory.current <= 0) return
    const scroller = articleRef.current?.closest('.tdm-page-slot')
    if (scroller instanceof HTMLElement) scroller.scrollTop = scrollMemory.current
  }, [items])

  function shift(delta: number) {
    const next = index + delta
    if (!chapters[next]) return
    shell.openChapter(work, chapters, next, from)
  }

  const fontOptions: Array<{ value: FontSize, label: string }> = [
    { value: 'small', label: t('settingsFontSmall') },
    { value: 'medium', label: t('settingsFontMedium') },
    { value: 'large', label: t('settingsFontLarge') }
  ]
  const backgroundOptions: Array<{ value: ReadingBackground, label: string }> = [
    { value: 'default', label: t('settingsBgDefault') },
    { value: 'soft', label: t('settingsBgSoft') },
    { value: 'dark', label: t('settingsBgDark') }
  ]

  return (
    <article ref={articleRef} className="tdm-page tdm-page--reader">
      <div className="tdm-read-tools">
        <FixedTabs
          id="tdm-novel-font"
          label={t('novelFontSize')}
          size="sm"
          value={shell.settings.fontSize}
          options={fontOptions}
          onChange={value => { void shell.updateSettings({ fontSize: value }) }}
        />
        <FixedTabs
          id="tdm-novel-bg"
          label={t('settingsBackground')}
          size="sm"
          value={shell.settings.readingBackground}
          options={backgroundOptions}
          onChange={value => { void shell.updateSettings({ readingBackground: value }) }}
        />
      </div>
      {error ? <Fault>{error}</Fault> : null}
      {items === null && !error ? <StateView tone="loading" label={t('novelLoading')} /> : null}
      {items && items.length === 0 ? <StateView tone="empty" label={t('novelEmpty')} /> : null}
      {items && items.length > 0 ? (
        <FadeIn>
          <h2 className="tdm-novel-title">{chapter?.name || work.name}</h2>
          <div className="tdm-novel-body" style={{ fontSize: FONT_PX[shell.settings.fontSize] }}>
            {items.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </div>
          <div className="tdm-chapter-end">
            <Button
              variant="primary"
              disabled={index >= chapters.length - 1}
              onClick={() => shift(1)}
            >
              {t('novelNext')}
            </Button>
          </div>
        </FadeIn>
      ) : null}
      <ChapterNav
        index={index}
        total={chapters.length}
        prevLabel={t('novelPrev')}
        nextLabel={t('novelNext')}
        onPrev={() => shift(-1)}
        onNext={() => shift(1)}
      />
    </article>
  )
}
