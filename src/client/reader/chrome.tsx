import React from 'react'
import { Button, IconChevronLeftOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, MediaKind } from '../types.ts'
import { IconButton } from '../ui.tsx'
import { TocPanel } from './panels.tsx'

export type ReaderPanel = 'toc' | 'settings' | null

export function ReaderChrome({
  title,
  chapters,
  index,
  kind,
  prevLabel,
  nextLabel,
  tocLabel,
  settingsLabel,
  settingsTitle,
  settingsCloseLabel,
  settingsContent,
  arrowKeys = true,
  panel,
  onBack,
  onPrev,
  onNext,
  onToggleToc,
  onToggleSettings,
  onClosePanel,
  onJump
}: {
  title: string
  chapters: Chapter[]
  index: number
  kind: MediaKind
  prevLabel: string
  nextLabel: string
  /** Defaults to novel「章节」; other kinds should pass a catalog label. */
  tocLabel?: string
  settingsLabel?: string
  settingsTitle?: string
  settingsCloseLabel?: string
  /** When set with onToggleSettings, shows the settings tool and drawer body. */
  settingsContent?: React.ReactNode
  /** When false, left/right stay with the focused player instead of changing chapter. */
  arrowKeys?: boolean
  panel: ReaderPanel
  onBack: () => void
  onPrev: () => void
  onNext: () => void
  onToggleToc: () => void
  onToggleSettings?: () => void
  onClosePanel: () => void
  onJump: (index: number) => void
}) {
  const { t } = useLocale()
  const tocOpen = panel === 'toc'
  const canSettings = Boolean(onToggleSettings && settingsContent)
  const settingsOpen = canSettings && panel === 'settings'
  const chaptersLabel = tocLabel || t('novelChapters')
  const settingsButtonLabel = settingsLabel || t('novelSettings')
  const settingsHeading = settingsTitle || settingsButtonLabel
  const settingsClose = settingsCloseLabel || t('novelSettingsClose')

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target
      if (target instanceof HTMLElement && target.closest('input, textarea, [contenteditable="true"]')) return
      if (event.key === 'Escape' && panel) {
        event.preventDefault()
        onClosePanel()
        return
      }
      if (!arrowKeys) return
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel, arrowKeys, onClosePanel, onPrev, onNext])

  return (
    <>
      <header className="tdm-kr-bar tdm-kr-bar--top">
        <div className="tdm-kr-bar__lead">
          <IconButton
            variant="outline"
            label={t('readerBack')}
            icon={<IconChevronLeftOutlineRegular size={14} />}
            onClick={onBack}
          />
          <p className="tdm-kr-bar__chapter" title={title}>{title}</p>
        </div>
        <div className="tdm-kr-bar__nav">
          <button
            type="button"
            className="tdm-kr-tool"
            disabled={index <= 0}
            onClick={onPrev}
          >
            {prevLabel}
          </button>
          <button
            type="button"
            className="tdm-kr-tool"
            disabled={index >= chapters.length - 1}
            onClick={onNext}
          >
            {nextLabel}
          </button>
          <button
            type="button"
            className="tdm-kr-tool"
            aria-pressed={tocOpen}
            onClick={onToggleToc}
          >
            {chaptersLabel}
          </button>
          {canSettings ? (
            <button
              type="button"
              className="tdm-kr-tool"
              aria-pressed={settingsOpen}
              onClick={onToggleSettings}
            >
              {settingsButtonLabel}
            </button>
          ) : null}
        </div>
      </header>
      {panel && (tocOpen || settingsOpen) ? (
        <>
          <button
            type="button"
            className="tdm-or-toc-backdrop"
            aria-label={settingsOpen ? settingsClose : t('novelTocClose')}
            onClick={onClosePanel}
          />
          <aside
            className="tdm-or-toc-drawer"
            aria-label={settingsOpen ? settingsHeading : t('novelToc')}
          >
            <header className="tdm-or-toc-drawer__head">
              <h2 className="tdm-or-toc-drawer__title">
                {settingsOpen ? settingsHeading : t('novelToc')}
              </h2>
              <Button variant="ghost" size="sm" onClick={onClosePanel}>
                {settingsOpen ? settingsClose : t('novelTocClose')}
              </Button>
            </header>
            {settingsOpen ? settingsContent : (
              <TocPanel chapters={chapters} index={index} kind={kind} onJump={onJump} />
            )}
          </aside>
        </>
      ) : null}
    </>
  )
}
