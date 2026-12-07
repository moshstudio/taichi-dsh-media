import React from 'react'
import {
  IconChevronLeftOutlineRegular,
  IconChevronRightOutlineRegular
} from '@deepseek-ai/dsh-client-ui-primitives'
import { useLocale } from '../locale-context.tsx'
import { IconButton } from '../ui.tsx'

export function MobileChrome({
  index,
  total,
  onToc,
  onSettings,
  onPrev,
  onNext
}: {
  index: number
  total: number
  onToc: () => void
  onSettings: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const { t } = useLocale()
  return (
    <div className="tdm-or-mobile" onClick={event => event.stopPropagation()}>
      <button type="button" className="tdm-or-mobile__text" onClick={onToc}>{t('novelToc')}</button>
      <div className="tdm-or-mobile__nav">
        <IconButton
          variant="outline"
          label={t('novelPrev')}
          disabled={index <= 0}
          icon={<IconChevronLeftOutlineRegular size={14} />}
          onClick={onPrev}
        />
        <span className="tdm-muted" aria-live="polite">
          {t('chapterOf', { current: total === 0 ? 0 : index + 1, total })}
        </span>
        <IconButton
          variant="outline"
          label={t('novelNext')}
          disabled={index >= total - 1}
          icon={<IconChevronRightOutlineRegular size={14} />}
          onClick={onNext}
        />
      </div>
      <button type="button" className="tdm-or-mobile__text" onClick={onSettings}>{t('novelSettings')}</button>
    </div>
  )
}
