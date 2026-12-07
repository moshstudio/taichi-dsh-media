import React from 'react'
import { Button, Input } from '@deepseek-ai/dsh-client-ui-primitives'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, ContentWidth, FontSize, LineHeight, ReadingBackground, Shell } from '../types.ts'
import { FixedTabs, StateView } from '../ui.tsx'

export function TocPanel({
  chapters,
  index,
  onJump
}: {
  chapters: Chapter[]
  index: number
  onJump: (index: number) => void
}) {
  const { t } = useLocale()
  const currentRef = React.useRef<HTMLButtonElement>(null)
  const [query, setQuery] = React.useState('')
  const [order, setOrder] = React.useState<'asc' | 'desc'>('asc')
  const [focusToken, setFocusToken] = React.useState(0)
  const needle = query.trim().toLowerCase()
  const rows = React.useMemo(() => {
    const listed = chapters
      .map((chapter, chapterIndex) => ({ chapter, chapterIndex }))
      .filter(item => !needle || item.chapter.name.toLowerCase().includes(needle))
    return order === 'asc' ? listed : [...listed].reverse()
  }, [chapters, needle, order])

  React.useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    currentRef.current?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
  }, [index, order, focusToken, needle])

  return (
    <div className="tdm-or-panel">
      <div className="tdm-or-panel__tools">
        <FixedTabs
          id="tdm-or-toc-order"
          label={t('catalogOrder')}
          size="sm"
          value={order}
          options={[
            { value: 'asc', label: t('catalogOrderAsc') },
            { value: 'desc', label: t('catalogOrderDesc') }
          ]}
          onChange={setOrder}
        />
        <Input
          aria-label={t('novelTocSearch')}
          placeholder={t('novelTocSearch')}
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setQuery('')
            setOrder('asc')
            setFocusToken(token => token + 1)
          }}
        >
          {t('novelJumpCurrent')}
        </Button>
      </div>
      {rows.length === 0 ? (
        <StateView tone="empty" label={t('novelTocEmpty')} />
      ) : (
        <ol className="tdm-or-toc">
          {rows.map(({ chapter, chapterIndex }) => {
            const current = chapterIndex === index
            return (
              <li key={`${chapter.url}-${chapterIndex}`}>
                <button
                  ref={current ? currentRef : undefined}
                  type="button"
                  className="tdm-or-toc__item"
                  aria-current={current ? 'true' : undefined}
                  onClick={() => onJump(chapterIndex)}
                >
                  <span className="tdm-dimmed">{chapterIndex + 1}</span>
                  <span>{chapter.name}</span>
                </button>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export function SettingsPanel({ shell }: { shell: Shell }) {
  const { t } = useLocale()
  const fontOptions: Array<{ value: FontSize, label: string }> = [
    { value: 'small', label: t('settingsFontSmall') },
    { value: 'medium', label: t('settingsFontMedium') },
    { value: 'large', label: t('settingsFontLarge') }
  ]
  const lineOptions: Array<{ value: LineHeight, label: string }> = [
    { value: 'compact', label: t('settingsLineCompact') },
    { value: 'normal', label: t('settingsLineNormal') },
    { value: 'relaxed', label: t('settingsLineRelaxed') }
  ]
  const widthOptions: Array<{ value: ContentWidth, label: string }> = [
    { value: 'narrow', label: t('settingsWidthNarrow') },
    { value: 'regular', label: t('settingsWidthRegular') },
    { value: 'wide', label: t('settingsWidthWide') }
  ]
  const papers: Array<{ value: ReadingBackground, label: string }> = [
    { value: 'default', label: t('settingsBgDefault') },
    { value: 'soft', label: t('settingsBgSoft') },
    { value: 'dark', label: t('settingsBgDark') }
  ]

  return (
    <div className="tdm-or-settings">
      <label className="tdm-or-settings__row">
        <span>{t('novelFontSize')}</span>
        <FixedTabs
          id="tdm-or-font"
          label={t('novelFontSize')}
          size="sm"
          value={shell.settings.fontSize}
          options={fontOptions}
          onChange={value => { void shell.updateSettings({ fontSize: value }) }}
        />
      </label>
      <label className="tdm-or-settings__row">
        <span>{t('settingsLineHeight')}</span>
        <FixedTabs
          id="tdm-or-line"
          label={t('settingsLineHeight')}
          size="sm"
          value={shell.settings.lineHeight}
          options={lineOptions}
          onChange={value => { void shell.updateSettings({ lineHeight: value }) }}
        />
      </label>
      <label className="tdm-or-settings__row">
        <span>{t('settingsContentWidth')}</span>
        <FixedTabs
          id="tdm-or-width"
          label={t('settingsContentWidth')}
          size="sm"
          value={shell.settings.contentWidth}
          options={widthOptions}
          onChange={value => { void shell.updateSettings({ contentWidth: value }) }}
        />
      </label>
      <div className="tdm-or-settings__row">
        <span>{t('novelBackground')}</span>
        <div className="tdm-or-papers" role="group" aria-label={t('novelBackground')}>
          {papers.map(paper => (
            <button
              key={paper.value}
              type="button"
              className="tdm-or-paper"
              data-tone={paper.value}
              aria-label={paper.label}
              aria-pressed={shell.settings.readingBackground === paper.value}
              title={paper.label}
              onClick={() => { void shell.updateSettings({ readingBackground: paper.value }) }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
