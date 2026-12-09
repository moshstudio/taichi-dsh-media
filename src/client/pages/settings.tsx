import React from 'react'
import { Button, Menu } from '@deepseek-ai/dsh-client-ui-primitives'
import { useLocale } from '../locale-context.tsx'
import type { MediaSettings, SearchScope, Shell } from '../types.ts'
import { KIND_KEY } from '../types.ts'
import { Fault, FixedTabs } from '../ui.tsx'

const CONCURRENCY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8] as const

export function SettingsPage({ shell }: { shell: Shell }) {
  const { t } = useLocale()
  const { settings } = shell
  const [error, setError] = React.useState<string | null>(null)
  const [concurrencyOpen, setConcurrencyOpen] = React.useState(false)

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

  const concurrencyItems = CONCURRENCY_OPTIONS.map(value => ({
    id: String(value),
    label: String(value)
  }))

  return (
    <section className="tdm-page tdm-page--narrow">
      <div className="tdm-settings">
        <fieldset className="tdm-settings__group">
          <legend className="tdm-settings__legend">{t('settingsSearch')}</legend>
          <div className="tdm-settings__row">
            <span>{t('settingsConcurrency')}</span>
            <Menu
              open={concurrencyOpen}
              onClose={() => setConcurrencyOpen(false)}
              selectedId={String(settings.concurrency)}
              align="end"
              side="bottom"
              portal
              items={concurrencyItems}
              onSelect={id => {
                setConcurrencyOpen(false)
                void patch({ concurrency: Number(id) })
              }}
              anchor={(
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="tdm-settings__select"
                  aria-label={t('settingsConcurrencyLabel')}
                  aria-haspopup="menu"
                  aria-expanded={concurrencyOpen}
                  onClick={() => setConcurrencyOpen(current => !current)}
                >
                  {settings.concurrency}
                </Button>
              )}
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
