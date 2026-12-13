import React from 'react'
import {
  Button,
  IconArchiveOutlineRegular,
  IconChevronLeftOutlineRegular,
  IconChevronRightOutlineRegular,
  IconDragHandleOutlineRegular,
  IconLoadingOutlineRegular,
  IconPlayOutlineRegular,
  IconSearchOutlineRegular,
  IconWarningOutlineRegular,
  SegmentedControl,
  SegmentedTabs
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { SegmentedTab } from '@deepseek-ai/dsh-client-ui-primitives'
import { useLocale } from './locale-context.tsx'

export function Cover({
  src,
  title,
  width,
  height,
  className,
  fluid = false
}: {
  src: string
  title: string
  width: number
  height: number
  className?: string
  fluid?: boolean
}) {
  const { t } = useLocale()
  return (
    <div
      className={['tdm-cover', fluid ? 'tdm-cover--fluid' : '', className || ''].filter(Boolean).join(' ')}
      style={fluid ? undefined : { width, height }}
    >
      {src ? (
        <img alt="" src={src} />
      ) : (
        <span style={{ fontSize: Math.max(14, Math.floor(width / 4)) }}>
          {title.slice(0, 1) || t('coverFallback')}
        </span>
      )}
    </div>
  )
}

export function Spinner({ size = 16, label }: { size?: number, label?: string }) {
  return (
    <span
      className="tdm-spin"
      style={{ width: size, height: size }}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'status' : undefined}
    >
      <IconLoadingOutlineRegular size={size} />
    </span>
  )
}

export function StateView({
  tone,
  label,
  action,
  layout = 'block'
}: {
  tone: 'loading' | 'empty' | 'error'
  label: string
  action?: React.ReactNode
  layout?: 'block' | 'inline' | 'overlay'
}) {
  const Icon = tone === 'loading'
    ? IconLoadingOutlineRegular
    : tone === 'error'
      ? IconWarningOutlineRegular
      : IconArchiveOutlineRegular
  const iconClass = tone === 'loading' ? 'tdm-spin' : undefined

  return (
    <div
      className={`tdm-state tdm-state--${tone} tdm-state--${layout}`}
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live={tone === 'loading' ? 'polite' : undefined}
      aria-busy={tone === 'loading' || undefined}
    >
      <span className={iconClass} aria-hidden="true">
        <Icon size={layout === 'inline' ? 16 : 22} />
      </span>
      <span className="tdm-state__label">{label}</span>
      {action}
    </div>
  )
}

export function EmptyState({
  title,
  action,
  icon = 'archive'
}: {
  title: string
  action?: React.ReactNode
  icon?: 'archive' | 'search'
}) {
  const Icon = icon === 'search' ? IconSearchOutlineRegular : IconArchiveOutlineRegular
  return (
    <div className="tdm-empty" role="status">
      <span className="tdm-empty__icon" aria-hidden="true">
        <Icon size={28} />
      </span>
      <p className="tdm-empty__title">{title}</p>
      {action}
    </div>
  )
}

export function Fault({ children }: { children: React.ReactNode }) {
  return (
    <div className="tdm-fault" role="alert">
      <IconWarningOutlineRegular size={16} />
      <span>{children}</span>
    </div>
  )
}

/** @deprecated Prefer StateView / EmptyState */
export function Status({ children, ...rest }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className="tdm-status" role="status" {...rest}>{children}</p>
}

export function SkeletonList({ rows = 4, plain = false, label }: { rows?: number, plain?: boolean, label?: string }) {
  return (
    <div
      className="tdm-skeleton-list"
      aria-hidden={label ? undefined : true}
      role={label ? 'status' : undefined}
      aria-label={label}
    >
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="tdm-skeleton-row">
          {plain ? null : <div className="tdm-skeleton-block" style={{ width: 56, height: 76 }} />}
          <div className="tdm-skeleton-lines">
            <div className="tdm-skeleton-block tdm-skeleton-block--line" style={{ width: '62%' }} />
            <div className="tdm-skeleton-block tdm-skeleton-block--line" style={{ width: plain ? '46%' : '40%' }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export function SkeletonGrid({ cells = 8, tall = true }: { cells?: number, tall?: boolean }) {
  return (
    <div className="tdm-skeleton-grid" aria-hidden="true">
      {Array.from({ length: cells }, (_, index) => (
        <div key={index} className="tdm-skeleton-card">
          <div className="tdm-skeleton-block" style={{ width: '100%', height: tall ? 160 : 84 }} />
          <div className="tdm-skeleton-block tdm-skeleton-block--line" style={{ width: '78%' }} />
        </div>
      ))}
    </div>
  )
}

export function FadeIn({ children, className }: { children: React.ReactNode, className?: string }) {
  return <div className={['tdm-fade-in', className].filter(Boolean).join(' ')}>{children}</div>
}

export type TabOption<Value extends string> = {
  value: Value
  label: string
  disabled?: boolean
}

export function toSegmentedTabs<Value extends string>(
  id: string,
  options: readonly TabOption<Value>[]
): SegmentedTab<Value>[] {
  return options.map(option => ({
    value: option.value,
    label: option.label,
    id: `${id}-${option.value}`,
    panelId: `${id}-${option.value}-panel`
  }))
}

/** Host SegmentedTabs for fixed, equal-width professional tabs. */
export function FixedTabs<Value extends string>({
  id,
  label,
  value,
  options,
  onChange,
  size = 'sm',
  className
}: {
  id: string
  label: string
  value: Value
  options: readonly TabOption<Value>[]
  onChange: (next: Value) => void
  size?: 'sm' | 'md'
  className?: string
}) {
  if (options.length === 0) return null
  if (options.length <= 3) {
    return (
      <SegmentedControl
        id={id}
        label={label}
        value={value}
        options={options}
        onChange={onChange}
        className={['tdm-fixed-tabs', className].filter(Boolean).join(' ')}
      />
    )
  }
  const items = toSegmentedTabs(id, options) as [SegmentedTab<Value>, ...SegmentedTab<Value>[]]
  return (
    <SegmentedTabs
      label={label}
      value={value}
      size={size}
      className={['tdm-fixed-tabs', className].filter(Boolean).join(' ')}
      items={items}
      onChange={onChange}
    />
  )
}

/** Underline tabs for long/scrollable lists (discover sources, categories). */
export function ScrollTabs<Value extends string>({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
  level = 'primary',
  showLabel = false
}: {
  id: string
  label: string
  value: Value
  options: readonly TabOption<Value>[]
  onChange: (next: Value) => void
  disabled?: boolean
  level?: 'primary' | 'secondary'
  showLabel?: boolean
}) {
  const listRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const root = listRef.current
    if (!root) return
    const active = root.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    const reduce = typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    active?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
  }, [value])

  React.useEffect(() => {
    const root = listRef.current
    if (!root) return
    const onWheel = (event: WheelEvent) => {
      if (root.scrollWidth <= root.clientWidth) return
      const dominant = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
      if (dominant === 0) return
      const max = root.scrollWidth - root.clientWidth
      const next = Math.min(max, Math.max(0, root.scrollLeft + dominant))
      if (next === root.scrollLeft) return
      event.preventDefault()
      root.scrollLeft = next
    }
    root.addEventListener('wheel', onWheel, { passive: false })
    return () => root.removeEventListener('wheel', onWheel)
  }, [options.length])

  if (options.length === 0) return null

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === 'ArrowLeft') next = (index - 1 + options.length) % options.length
    else if (event.key === 'ArrowRight') next = (index + 1) % options.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = options.length - 1
    else return
    event.preventDefault()
    const option = options[next]
    if (!option || option.disabled) return
    onChange(option.value)
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]').item(next)?.focus()
  }

  const tabs = (
    <div
      className={level === 'secondary' ? 'tdm-tabs tdm-tabs--secondary' : 'tdm-tabs tdm-tabs--primary'}
      role="tablist"
      aria-label={label}
      id={id}
      ref={listRef}
    >
      {options.map((option, index) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            id={`${id}-${option.value}`}
            aria-selected={selected}
            aria-controls={`${id}-${option.value}-panel`}
            tabIndex={selected ? 0 : -1}
            disabled={disabled || option.disabled}
            className={level === 'secondary' ? 'tdm-tab tdm-tab--secondary' : 'tdm-tab tdm-tab--primary'}
            onClick={() => {
              if (!selected) onChange(option.value)
            }}
            onKeyDown={event => onKeyDown(event, index)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )

  if (!showLabel) return tabs

  return (
    <div className={level === 'secondary' ? 'tdm-tabs-row tdm-tabs-row--secondary' : 'tdm-tabs-row'}>
      <span className="tdm-tabs-row__label" aria-hidden="true">{label}</span>
      {tabs}
    </div>
  )
}

type IconButtonProps = {
  icon: React.ReactNode
  label: string
  onClick?: () => void
  variant?: 'primary' | 'ghost' | 'outline' | 'toolbar'
  size?: 'sm' | 'md'
  disabled?: boolean
  busy?: boolean
  pressed?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

/** Square icon-only control built on host Button. */
export function IconButton({
  icon,
  label,
  onClick,
  variant = 'outline',
  size = 'sm',
  disabled,
  busy,
  pressed,
  type = 'button',
  className
}: IconButtonProps) {
  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      disabled={disabled || busy}
      aria-label={label}
      aria-pressed={pressed}
      aria-busy={busy || undefined}
      title={label}
      className={[
        'tdm-icon-btn',
        size === 'md' ? 'tdm-icon-btn--md' : '',
        pressed ? 'tdm-icon-btn--liked' : '',
        className || ''
      ].filter(Boolean).join(' ')}
      icon={busy ? <Spinner size={size === 'md' ? 16 : 14} /> : icon}
      onClick={onClick}
    />
  )
}

/**
 * Hold-to-drag grip for list reordering.
 * Uses DeepSeek's {@link IconDragHandleOutlineRegular}; pair with
 * `useRowDragPreview` on the row for the official drag snapshot.
 */
export function DragHandle({
  label,
  title,
  description,
  disabled,
  onDragStart,
  onDragEnd,
  onKeyDown
}: {
  label: string
  title?: string
  description?: string
  disabled?: boolean
  onDragStart: (event: React.DragEvent<HTMLButtonElement>) => void
  onDragEnd: () => void
  onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void
}) {
  return (
    <button
      type="button"
      className="tdm-drag-handle"
      draggable={!disabled}
      disabled={disabled}
      title={title || label}
      aria-label={label}
      aria-description={description}
      aria-keyshortcuts="ArrowUp ArrowDown"
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onKeyDown={onKeyDown}
    >
      <IconDragHandleOutlineRegular size={14} />
    </button>
  )
}

export function ChapterNav({
  index,
  total,
  prevLabel,
  nextLabel,
  onPrev,
  onNext
}: {
  index: number
  total: number
  prevLabel: string
  nextLabel: string
  onPrev: () => void
  onNext: () => void
}) {
  const { t } = useLocale()
  return (
    <div className="tdm-chapter-nav">
      <IconButton
        variant="outline"
        label={prevLabel}
        disabled={index <= 0}
        icon={<IconChevronLeftOutlineRegular size={14} />}
        onClick={onPrev}
      />
      <span className="tdm-muted" aria-live="polite">
        {t('chapterOf', { current: total === 0 ? 0 : index + 1, total })}
      </span>
      <IconButton
        variant="outline"
        label={nextLabel}
        disabled={index >= total - 1}
        icon={<IconChevronRightOutlineRegular size={14} />}
        onClick={onNext}
      />
    </div>
  )
}

function FavoriteStar({ filled }: { filled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3.2 14.7 8.7l6 .9-4.4 4.2 1 6-5.3-2.8L6.7 19.8l1-6L3.3 9.6l6-.9L12 3.2z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 1.7}
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function FavoriteButton({
  active,
  busy,
  label,
  onClick
}: {
  active: boolean
  busy?: boolean
  label: string
  onClick: () => void
}) {
  return (
    <IconButton
      variant={active ? 'primary' : 'outline'}
      label={label}
      busy={busy}
      pressed={active}
      icon={<FavoriteStar filled={active} />}
      onClick={onClick}
    />
  )
}

export function ResumeMark({ label }: { label: string }) {
  return (
    <span className="tdm-resume-mark" title={label} aria-label={label}>
      <IconPlayOutlineRegular size={12} />
    </span>
  )
}

export function readerSurfaceClass(mode: 'default' | 'soft' | 'dark'): string {
  if (mode === 'soft') return 'tdm-reader-surface--soft'
  if (mode === 'dark') return 'tdm-reader-surface--dark'
  return ''
}
