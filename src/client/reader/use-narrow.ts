import React from 'react'

/** 阅读槽窄过这个宽度时，改成点击唤出顶底栏和底部抽屉。 */
const NARROW_MAX = 720

export function useNarrowReader(): boolean {
  const [narrow, setNarrow] = React.useState(false)

  React.useLayoutEffect(() => {
    const shell = document.querySelector('.tdm-or-shell')
    const slot = shell?.closest('.tdm-page-slot')
    const target = slot instanceof HTMLElement ? slot : shell
    if (!(target instanceof HTMLElement)) return
    const update = () => setNarrow(target.clientWidth < NARROW_MAX)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return narrow
}
