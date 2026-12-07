import React from 'react'
import { useLocale } from '../locale-context.tsx'

export type ReaderAction = 'toc' | 'detail' | 'shelf' | 'night' | 'settings' | 'top'

export function DesktopRail({
  active,
  favorited,
  night,
  showTop,
  onAction
}: {
  active: 'toc' | 'settings' | null
  favorited: boolean
  night: boolean
  showTop: boolean
  onAction: (action: ReaderAction) => void
}) {
  const { t } = useLocale()
  const items: Array<{ id: ReaderAction, label: string, pressed?: boolean, icon: React.ReactNode }> = [
    { id: 'toc', label: t('novelRailToc'), pressed: active === 'toc', icon: <IconList /> },
    { id: 'detail', label: t('novelBookDetail'), icon: <IconBook /> },
    { id: 'shelf', label: t('novelAddShelf'), pressed: favorited, icon: <IconShelf /> },
    { id: 'night', label: night ? t('novelDayMode') : t('novelNightMode'), pressed: night, icon: night ? <IconSun /> : <IconMoon /> },
    { id: 'settings', label: t('novelRailSettings'), pressed: active === 'settings', icon: <IconSliders /> }
  ]
  return (
    <aside className="tdm-qd-rail" aria-label={t('novelTools')}>
      <div className="tdm-qd-rail__stack">
        {items.map(item => (
          <button
            key={item.id}
            type="button"
            className="tdm-qd-rail__btn"
            aria-pressed={item.pressed || false}
            aria-label={item.label}
            title={item.label}
            onClick={() => onAction(item.id)}
          >
            <span className="tdm-qd-rail__icon" aria-hidden="true">{item.icon}</span>
            <span className="tdm-qd-rail__label">{item.label}</span>
          </button>
        ))}
      </div>
      {showTop ? (
        <button
          type="button"
          className="tdm-qd-rail__top"
          aria-label={t('readerTop')}
          title={t('readerTop')}
          onClick={() => onAction('top')}
        >
          <IconTop />
        </button>
      ) : null}
    </aside>
  )
}

function IconList() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 5h12M4 10h12M4 15h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function IconBook() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 4.5h5.2c.9 0 1.6.7 1.6 1.6V16c0-.9-.7-1.5-1.6-1.5H4V4.5Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 4.5h-5.2c-.9 0-1.6.7-1.6 1.6V16c0-.9.7-1.5 1.6-1.5H16V4.5Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function IconShelf() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 15.5V5.8c0-.7.6-1.3 1.3-1.3h10.4c.7 0 1.3.6 1.3 1.3v9.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 15.5h14M6.5 7.5v5M10 7.5v5M13.5 7.5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function IconMoon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M15.2 11.6A6.2 6.2 0 0 1 8.4 4.8 6.3 6.3 0 1 0 15.2 11.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function IconSun() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 2.8v1.6M10 15.6v1.6M2.8 10h1.6M15.6 10h1.6M4.7 4.7l1.1 1.1M14.2 14.2l1.1 1.1M14.2 5.8l1.1-1.1M4.7 15.3l1.1-1.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function IconSliders() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 6.5h12M4 13.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7.5" cy="6.5" r="1.8" fill="currentColor" />
      <circle cx="12.5" cy="13.5" r="1.8" fill="currentColor" />
    </svg>
  )
}

function IconTop() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M4.5 11.5 9 7l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
