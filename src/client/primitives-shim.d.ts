declare module 'react-dom' {
  import type { ReactNode } from 'react'
  export function createPortal(children: ReactNode, container: Element): ReactNode
}

declare module '@deepseek-ai/dsh-client-ui-primitives' {
  import type { CSSProperties, InputHTMLAttributes, ReactNode, Ref } from 'react'

  export type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'toolbar'

  export const Button: React.ForwardRefExoticComponent<{
    variant?: ButtonVariant
    size?: 'sm' | 'md' | 'lg'
    icon?: ReactNode
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
    className?: string
    style?: CSSProperties
    title?: string
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
    children?: ReactNode
    'aria-label'?: string
    'aria-pressed'?: boolean | 'true' | 'false'
    'aria-expanded'?: boolean | 'true' | 'false'
    'aria-haspopup'?: boolean | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog'
    'aria-current'?: 'page' | undefined
    'aria-busy'?: boolean | 'true' | 'false'
    'data-dsh-workbench-toolbar'?: string
  } & React.RefAttributes<HTMLButtonElement>>

  export const Input: React.ForwardRefExoticComponent<{
    icon?: ReactNode
    className?: string
  } & InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>>

  export function Switch(props: {
    checked: boolean
    onChange: (next: boolean) => void
    label: string
    disabled?: boolean
    title?: string
    className?: string
  }): React.JSX.Element

  export interface SegmentedControlOption<Value extends string> {
    value: Value
    label: string
    disabled?: boolean
    title?: string
  }

  export function SegmentedControl<Value extends string>(props: {
    id: string
    value: Value
    options: readonly SegmentedControlOption<Value>[]
    onChange: (next: Value) => void
    label: string
    disabled?: boolean
    className?: string
  }): React.JSX.Element

  export interface SegmentedTab<Value extends string = string> {
    value: Value
    label: ReactNode
    id: string
    panelId: string
  }

  export function SegmentedTabs<Value extends string>(props: {
    items: readonly [SegmentedTab<Value>, ...SegmentedTab<Value>[]]
    value: Value
    onChange: (value: Value) => void
    label: string
    className?: string
    size?: 'sm' | 'md'
  }): React.JSX.Element

  export function Modal(props: {
    open: boolean
    onClose: () => void
    title: string
    closeLabel: string
    tone?: 'warning'
    description?: string
    children?: ReactNode
    footer?: ReactNode
    className?: string
    contentClassName?: string
    backdropBlur?: boolean
  }): React.JSX.Element | null

  export function Toast(props: {
    text: string
    icon?: ReactNode
    tone?: 'success'
    holdMs?: number
    onDone: () => void
  }): React.JSX.Element

  export interface MenuItem {
    id: string
    label: string
    disabled?: boolean
    danger?: boolean
  }

  export function Menu(props: {
    open: boolean
    onClose: () => void
    items: readonly MenuItem[]
    selectedId?: string
    onSelect: (id: string) => void
    align?: 'start' | 'end'
    side?: 'top' | 'bottom' | 'right'
    portal?: boolean
    compact?: boolean
    autoFocus?: boolean
    anchor?: ReactNode
    className?: string
  }): React.JSX.Element

  export function IconSearchOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconSettingsOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconLikeOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconListPenOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconBrowseOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconPlayOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconMicrophoneOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconCodeOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconChevronLeftOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconSparkleRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconTrashOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconLoadingOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconWarningOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconArchiveOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
  export function IconChevronRightOutlineRegular(props: { size?: number, className?: string }): React.JSX.Element
}
