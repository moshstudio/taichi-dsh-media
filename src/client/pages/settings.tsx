import React from 'react'
import { Input } from '@deepseek-ai/dsh-client-ui-primitives'
import { useLocale } from '../locale-context.tsx'
import type { FontSize, LineHeight, ContentWidth, MediaSettings, ReadingBackground, SearchScope, Shell } from '../types.ts'
import { KIND_KEY } from '../types.ts'
import { Fault, FixedTabs } from '../ui.tsx'

const RATES = ['0.75', '1', '1.25', '1.5', '2'] as const

export function SettingsPage({ shell }: { shell: Shell }) {
  const { t } = useLocale()
  const { settings } = shell
  const [error, setError] = React.useState<string | null>(null)
  const [testKeyword, setTestKeyword] = React.useState(settings.testKeyword)

  React.useEffect(() => {
    setTestKeyword(settings.testKeyword)
  }, [settings.testKeyword])

  async function patch(next: Partial<MediaSettings>) {
    setError(null)
    try {
      await shell.updateSettings(next)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  async function commitTestKeyword() {
    const next = testKeyword.trim()
    if (next === settings.testKeyword) return
    await patch({ testKeyword: next })
  }

  const scopeOptions: Array<{ value: SearchScope, label: string }> = [
    { value: 'all', label: t('kindAll') },
    { value: 'novel', label: t(KIND_KEY.novel) },
    { value: 'manga', label: t(KIND_KEY.manga) },
    { value: 'video', label: t(KIND_KEY.video) },
    { value: 'audio', label: t(KIND_KEY.audio) }
  ]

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

  const widthOptions: Array<{ value: ContentWidth, label: string }> = [
    { value: 'narrow', label: t('settingsWidthNarrow') },
    { value: 'regular', label: t('settingsWidthRegular') },
    { value: 'wide', label: t('settingsWidthWide') }
  ]

  const lineOptions: Array<{ value: LineHeight, label: string }> = [
    { value: 'compact', label: t('settingsLineCompact') },
    { value: 'normal', label: t('settingsLineNormal') },
    { value: 'relaxed', label: t('settingsLineRelaxed') }
  ]

  const rateValue = String(settings.playbackRate) as typeof RATES[number]
  const rateOptions = RATES.map(rate => ({
    value: rate,
    label: Number(rate).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')
  }))

  return (
    <section className="tdm-page tdm-page--narrow">
      <div className="tdm-settings">
        <fieldset className="tdm-settings__group">
          <legend className="tdm-settings__legend">{t('settingsSearch')}</legend>
          <div className="tdm-settings__row">
            <span>{t('settingsConcurrency', { value: settings.concurrency })}</span>
            <input
              className="tdm-range"
              aria-label={t('settingsConcurrencyLabel')}
              type="range"
              min={1}
              max={8}
              step={1}
              value={settings.concurrency}
              onChange={event => void patch({ concurrency: Number(event.target.value) })}
            />
          </div>
          <div className="tdm-settings__row tdm-settings__row--stack">
            <span>{t('settingsDefaultKind')}</span>
            <FixedTabs
              id="tdm-settings-scope"
              label={t('settingsDefaultKind')}
              value={settings.defaultSearchKind}
              options={scopeOptions}
              onChange={value => void patch({ defaultSearchKind: value })}
            />
          </div>
          <div className="tdm-settings__row tdm-settings__row--stack">
            <span>{t('settingsTestKeyword')}</span>
            <Input
              className="tdm-field tdm-field--line"
              value={testKeyword}
              placeholder={t('settingsTestKeywordPlaceholder')}
              aria-label={t('settingsTestKeywordLabel')}
              onChange={event => setTestKeyword(event.target.value)}
              onBlur={() => void commitTestKeyword()}
              onKeyDown={event => {
                if (event.key === 'Enter') {
                  event.currentTarget.blur()
                }
              }}
            />
            <p className="tdm-muted tdm-settings__hint">{t('settingsTestKeywordHint')}</p>
          </div>
        </fieldset>

        <fieldset className="tdm-settings__group">
          <legend className="tdm-settings__legend">{t('settingsReading')}</legend>
          <div className="tdm-settings__row">
            <span>{t('settingsFontSize')}</span>
            <FixedTabs
              id="tdm-settings-font"
              label={t('settingsFontSize')}
              value={settings.fontSize}
              options={fontOptions}
              onChange={value => void patch({ fontSize: value })}
            />
          </div>
          <div className="tdm-settings__row">
            <span>{t('settingsBackground')}</span>
            <FixedTabs
              id="tdm-settings-bg"
              label={t('settingsBackground')}
              value={settings.readingBackground}
              options={backgroundOptions}
              onChange={value => void patch({ readingBackground: value })}
            />
          </div>
          <div className="tdm-settings__row">
            <span>{t('settingsLineHeight')}</span>
            <FixedTabs
              id="tdm-settings-line"
              label={t('settingsLineHeight')}
              value={settings.lineHeight}
              options={lineOptions}
              onChange={value => void patch({ lineHeight: value })}
            />
          </div>
          <div className="tdm-settings__row">
            <span>{t('settingsContentWidth')}</span>
            <FixedTabs
              id="tdm-settings-width"
              label={t('settingsContentWidth')}
              value={settings.contentWidth}
              options={widthOptions}
              onChange={value => void patch({ contentWidth: value })}
            />
          </div>
        </fieldset>

        <fieldset className="tdm-settings__group">
          <legend className="tdm-settings__legend">{t('settingsPlayback')}</legend>
          <div className="tdm-settings__row">
            <span>{t('settingsRate')}</span>
            <FixedTabs
              id="tdm-settings-rate"
              label={t('settingsRate')}
              value={RATES.includes(rateValue) ? rateValue : '1'}
              options={rateOptions}
              onChange={value => void patch({ playbackRate: Number(value) })}
            />
          </div>
        </fieldset>

        <fieldset className="tdm-settings__group">
          <legend className="tdm-settings__legend">{t('settingsData')}</legend>
          <p className="tdm-status">{t('settingsDataHint')}</p>
          <p className="tdm-muted" style={{ marginTop: 8, overflowWrap: 'anywhere' }}>
            {shell.dataDir || t('settingsDataFallback')}
          </p>
        </fieldset>
      </div>
      {error ? <Fault>{error}</Fault> : null}
    </section>
  )
}
