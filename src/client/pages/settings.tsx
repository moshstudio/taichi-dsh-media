import React from 'react'
import { useLocale } from '../locale-context.tsx'
import type { FontSize, MediaSettings, ReadingBackground, SearchScope, Shell } from '../types.ts'
import { KIND_KEY } from '../types.ts'
import { Fault, FixedTabs } from '../ui.tsx'

const RATES = ['0.75', '1', '1.25', '1.5', '2'] as const

export function SettingsPage({ shell }: { shell: Shell }) {
  const { t } = useLocale()
  const { settings } = shell
  const [error, setError] = React.useState<string | null>(null)

  async function patch(next: Partial<MediaSettings>) {
    setError(null)
    try {
      await shell.updateSettings(next)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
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
