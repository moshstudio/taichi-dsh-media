export const HOST_SELECTOR = '[data-tdm-sidebar-host]'

const WORKSPACES_ANCHOR = '[data-slot="sidebar.workspaces"]'
const ROOT_ATTR = 'data-tdm-sidebar-root'
const REGION_ATTR = 'data-tdm-sidebar-region'
const HIDE_ATTR = 'data-tdm-sidebar-hide'

type OpenSnapshot = { open: boolean }

export type SidebarController = {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => OpenSnapshot
}

export function seatSidebar(controller: SidebarController): () => void {
  let root: HTMLElement | undefined
  let host: HTMLElement | undefined
  let region: HTMLElement | undefined
  let hidden: HTMLElement[] = []
  let scheduled = 0

  const paint = () => {
    const open = controller.getSnapshot().open
    document.documentElement.toggleAttribute('data-tdm-active', open)
    const nextRoot = sidebarRoot()
    const nextRegion = nextRoot ? regionSeat(nextRoot) : undefined
    if (!nextRoot || !nextRegion) return
    if (root !== nextRoot) {
      clearOverlay()
      root = nextRoot
      root.setAttribute(ROOT_ATTR, '')
    }
    if (region !== nextRegion) {
      region?.removeAttribute(REGION_ATTR)
      region = nextRegion
      region.setAttribute(REGION_ATTR, '')
    }
    host = placeHost(region, host)
    hidden = open ? hideSessionSurface(root, hidden) : releaseHidden(hidden)
  }

  const schedule = () => {
    if (scheduled !== 0) return
    scheduled = window.setTimeout(() => {
      scheduled = 0
      paint()
    }, 0)
  }

  const observer = new MutationObserver(schedule)
  observer.observe(document.body, { childList: true, subtree: true })
  const stop = controller.subscribe(paint)
  paint()

  return () => {
    stop()
    observer.disconnect()
    if (scheduled !== 0) window.clearTimeout(scheduled)
    clearOverlay()
    document.documentElement.removeAttribute('data-tdm-active')
  }

  function clearOverlay() {
    host?.remove()
    host = undefined
    region?.removeAttribute(REGION_ATTR)
    region = undefined
    root?.removeAttribute(ROOT_ATTR)
    root = undefined
    for (const block of hidden) block.removeAttribute(HIDE_ATTR)
    hidden = []
  }

  function releaseHidden(previous: HTMLElement[]) {
    for (const block of previous) block.removeAttribute(HIDE_ATTR)
    return []
  }
}

function placeHost(region: HTMLElement, current: HTMLElement | undefined) {
  if (current?.isConnected && current.parentElement === region) return current
  current?.remove()
  const host = document.createElement('div')
  host.setAttribute('data-tdm-sidebar-host', '')
  region.append(host)
  return host
}

function sidebarRoot() {
  const region = seatOf(WORKSPACES_ANCHOR)
  if (!region) return undefined
  const action = newSessionButton()
  for (let candidate = region.parentElement; candidate && candidate !== document.body; candidate = candidate.parentElement) {
    if (candidate.hasAttribute('data-sidebar-scrollport')) continue
    const chrome = candidate.querySelector('[data-slot="sidebar.brand.mark"], [data-slot="sidebar.brand.name"], [data-slot="sidebar.footer.action"], [data-slot="sidebar.settings"]')
    const ownsChrome = chrome && blockHolding(candidate, chrome) !== candidate
    if ((action && candidate.contains(action)) || ownsChrome) return candidate
  }
  return region.parentElement ?? undefined
}

function regionSeat(root: HTMLElement) {
  const anchored = seatOf(WORKSPACES_ANCHOR)
  return anchored && root.contains(anchored) && anchored !== root ? anchored : undefined
}

function seatOf(selector: string) {
  for (const anchor of document.querySelectorAll(selector)) {
    if (!(anchor instanceof HTMLElement) || !isVisible(anchor)) continue
    const seat = boxAncestor(anchor)
    if (seat && isVisible(seat)) return seat
  }
  return undefined
}

function boxAncestor(anchor: HTMLElement) {
  let node = anchor.parentElement
  while (node) {
    if (!isContents(node)) return node
    node = node.parentElement
  }
  return undefined
}

function isContents(node: HTMLElement) {
  const inline = node.getAttribute('style') ?? ''
  if (/display:\s*contents/.test(inline)) return true
  return typeof getComputedStyle === 'function' && getComputedStyle(node).display === 'contents'
}

function isVisible(node: HTMLElement) {
  if (!node.isConnected) return false
  if (typeof getComputedStyle !== 'function') return true
  for (let cursor: HTMLElement | null = node; cursor && cursor !== document.body; cursor = cursor.parentElement) {
    let display = ''
    try { display = getComputedStyle(cursor).display } catch { display = '' }
    if (display === 'none') return false
  }
  return true
}

function newSessionButton(root: ParentNode = document) {
  return Array.from(root.querySelectorAll('button')).find(button =>
    /new session|new chat|新建会话|新会话/.test(`${button.getAttribute('aria-label') ?? ''} ${button.textContent ?? ''}`.toLowerCase())
    && button.closest(WORKSPACES_ANCHOR) === null
    && isVisible(button))
}

function hideSessionSurface(root: HTMLElement, previous: HTMLElement[]) {
  const next = ['[data-slot="sidebar.panellist"]', '[data-slot="sidebar.quickSwitcher"]', '[data-slot="sidebar.primaryNavigation"]']
    .flatMap(selector => Array.from(root.querySelectorAll(selector)))
    .map(node => blockHolding(root, node))
    .filter((node, index, nodes): node is HTMLElement => {
      if (!node) return false
      return nodes.indexOf(node) === index
        && !node.querySelector('[data-slot="sidebar.brand.mark"], [data-slot="sidebar.footer.action"], [data-slot="sidebar.settings"], [data-tdm-sidebar-host]')
    })
  for (const block of previous) {
    if (!next.includes(block)) block.removeAttribute(HIDE_ATTR)
  }
  for (const block of next) block.setAttribute(HIDE_ATTR, '')
  return next
}

function blockHolding(root: HTMLElement, node: Element) {
  return Array.from(root.children).find((child): child is HTMLElement => child instanceof HTMLElement && child.contains(node))
}
