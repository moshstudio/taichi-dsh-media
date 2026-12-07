import React from 'react'

/** 书页两侧留给工具栏的边距。槽比书页窄过这段时，改成底部工具条。 */
const RAIL_GUTTER = 160

export function useNarrowReader(framePx: number): boolean {
  const [narrow, setNarrow] = React.useState(false)

  React.useLayoutEffect(() => {
    const shell = document.querySelector('.tdm-or-shell')
    const slot = shell?.closest('.tdm-page-slot')
    const target = slot instanceof HTMLElement ? slot : shell
    if (!(target instanceof HTMLElement)) return
    const update = () => setNarrow(target.clientWidth < framePx + RAIL_GUTTER)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(target)
    return () => observer.disconnect()
  }, [framePx])

  return narrow
}
