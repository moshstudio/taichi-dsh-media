import React from 'react'
import { Toast } from '@deepseek-ai/dsh-client-ui-primitives'

export type Translate = (key: string, vars?: Record<string, string | number>) => string

type ToastState = {
  id: number
  text: string
  tone?: 'success'
} | null

type LocaleContextValue = {
  t: Translate
  pushToast: (text: string, tone?: 'success') => void
}

const LocaleContext = React.createContext<LocaleContextValue | null>(null)

export function formatMessage(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = vars[name]
    return value === undefined ? match : String(value)
  })
}

export function createTranslate(dictionary: Record<string, string>): Translate {
  return (key, vars) => formatMessage(dictionary[key] ?? key, vars)
}

export function LocaleProvider({
  t,
  children
}: {
  t: Translate
  children: React.ReactNode
}) {
  const [toast, setToast] = React.useState<ToastState>(null)
  const seq = React.useRef(0)

  const pushToast = React.useCallback((text: string, tone?: 'success') => {
    seq.current += 1
    setToast({ id: seq.current, text, tone })
  }, [])

  const value = React.useMemo(() => ({ t, pushToast }), [t, pushToast])

  return (
    <LocaleContext.Provider value={value}>
      {children}
      {toast ? (
        <Toast
          key={toast.id}
          text={toast.text}
          tone={toast.tone}
          holdMs={2400}
          onDone={() => setToast(current => current?.id === toast.id ? null : current)}
        />
      ) : null}
    </LocaleContext.Provider>
  )
}

export function useLocale(): LocaleContextValue {
  const value = React.useContext(LocaleContext)
  if (!value) throw new Error('LocaleProvider missing')
  return value
}
