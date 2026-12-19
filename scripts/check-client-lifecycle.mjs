import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as esbuild from 'esbuild'

const require = createRequire(import.meta.url)

class FakeElement {
  constructor(tag = 'div') {
    this.tag = tag
    this.id = ''
    this.dataset = {}
    this.textContent = ''
    this.attributes = {}
    this.children = []
    this.nodeType = 1
    this.parentElement = null
    this.isConnected = true
    this.style = {}
  }
  setAttribute(name, value) { this.attributes[name] = String(value) }
  getAttribute(name) { return this.attributes[name] }
  hasAttribute(name) { return name in this.attributes }
  toggleAttribute(name, force) {
    const next = force ?? !this.hasAttribute(name)
    if (next) this.setAttribute(name, '')
    else this.removeAttribute(name)
    return next
  }
  removeAttribute(name) { delete this.attributes[name] }
  append(...items) {
    for (const item of items) this.insertBefore(item, null)
  }
  appendChild(item) { return this.insertBefore(item, null) }
  insertBefore(item, before) {
    item.parentElement = this
    const index = before ? this.children.indexOf(before) : -1
    if (index < 0) this.children.push(item)
    else this.children.splice(index, 0, item)
    return item
  }
  remove() {
    const siblings = this.parentElement?.children
    if (!siblings) return
    const index = siblings.indexOf(this)
    if (index >= 0) siblings.splice(index, 1)
    this.parentElement = null
  }
  querySelectorAll(selector) {
    return [this, ...walk(this)].filter(node => node.matches(selector))
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null }
  matches(selector) {
    if (selector === 'button') return this.tag === 'button'
    const tagged = selector.match(/^([a-z0-9-]+)?\[([^\]=]+)(?:=["']?([^"'\]]+)["']?)?\]$/i)
    if (tagged) {
      if (tagged[1] && this.tag !== tagged[1]) return false
      const name = tagged[2]
      if (!(name in this.attributes) && !(name === 'data-plugin-css' && this.dataset.pluginCss)) return false
      if (tagged[3] == null) return true
      return this.attributes[name] === tagged[3] || this.dataset.pluginCss === tagged[3]
    }
    const attribute = selector.match(/^\[([^\]=]+)/)?.[1]
    return attribute ? attribute in this.attributes : false
  }
  contains(other) { return this === other || this.children.some(child => child.contains(other)) }
  addEventListener() {}
  closest() { return null }
}

function walk(node) {
  return (node.children ?? []).flatMap(child => [child, ...walk(child)])
}

function stubDomAndReact() {
  globalThis.HTMLElement = FakeElement
  const html = new FakeElement('html')
  const body = new FakeElement('body')
  const head = new FakeElement('head')
  const listeners = new Map()
  globalThis.window = globalThis
  globalThis.getComputedStyle = () => ({ display: 'block' })
  globalThis.document = {
    head, body, documentElement: html, listeners,
    addEventListener(type, listener) {
      const list = listeners.get(type) ?? new Set()
      list.add(listener)
      listeners.set(type, list)
    },
    removeEventListener(type, listener) {
      listeners.get(type)?.delete(listener)
    },
    createElement: tag => {
      const node = new FakeElement(tag)
      node.dataset = new Proxy(node.dataset, {
        set(target, key, value) {
          target[key] = value
          if (key === 'pluginCss') node.attributes['data-plugin-css'] = String(value)
          if (key === 'plugin') node.attributes['data-plugin'] = String(value)
          return true
        }
      })
      return node
    },
    createElementNS: () => new FakeElement('svg'),
    querySelectorAll: selector => walk(head).concat(walk(body), walk(html)).filter(node => node.matches(selector)),
    querySelector: selector => document.querySelectorAll(selector)[0] ?? null,
    getElementById: id => walk(head).concat(walk(body), walk(html)).find(node => node.id === id) ?? null,
    dispatchEvent() { return true }
  }
  globalThis.MutationObserver = class {
    observe() {}
    disconnect() {}
  }
  const icon = () => null
  const primitives = {
    Button: props => ({ type: 'button', props }),
    Input: props => ({ type: 'input', props }),
    Menu: props => ({ type: 'menu', props }),
    Modal: props => ({ type: 'modal', props }),
    Switch: props => ({ type: 'switch', props }),
    Toast: props => ({ type: 'toast', props }),
    SegmentedTabs: props => ({ type: 'tabs', props }),
    SegmentedControl: props => ({ type: 'segmented', props }),
    IconSearchOutlineRegular: icon,
    IconListPenOutlineRegular: icon,
    IconBrowseOutlineRegular: icon,
    IconPlayOutlineRegular: icon,
    IconMicrophoneOutlineRegular: icon,
    IconCodeOutlineRegular: icon,
    IconSettingsOutlineRegular: icon,
    IconChevronLeftOutlineRegular: icon,
    IconChevronRightOutlineRegular: icon,
    IconLoadingOutlineRegular: icon,
    IconWarningOutlineRegular: icon,
    IconArchiveOutlineRegular: icon,
    IconTrashOutlineRegular: icon
  }
  globalThis.require = name => {
    if (name === 'react' || name === 'react-dom') return require(name)
    if (name === '@deepseek-ai/dsh-client-ui-primitives') return primitives
    throw new Error(name)
  }
}

async function loadSessionCache() {
  const built = await esbuild.build({
    entryPoints: ['src/client/session-cache.ts'],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral'
  })
  const dir = await mkdtemp(join(tmpdir(), 'tdm-session-'))
  const file = join(dir, 'session-cache.mjs')
  await writeFile(file, built.outputFiles[0].text)
  const mod = await import(pathToFileURL(file).href)
  return { dir, mod }
}

async function loadClientApply() {
  stubDomAndReact()
  let loaded
  globalThis.window.__ModuleLoader__ = {
    load({ factory }) {
      loaded = factory(name => globalThis.require(name))
    }
  }
  const source = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')
  const run = new Function('window', 'document', 'require', 'MutationObserver', 'HTMLElement', source)
  run(globalThis.window, globalThis.document, globalThis.require, globalThis.MutationObserver, globalThis.HTMLElement)
  if (!loaded?.apply) throw new Error('client bundle did not register apply')
  return loaded
}

const cache = await loadSessionCache()
try {
  cache.mod.writeCatalogSnapshot('s1', 'https://example.com/a', {
    chapters: [],
    page: 1,
    hasMore: false,
    order: 'asc',
    query: '',
    synopsisOpen: false,
    scrollTop: 12,
    favorite: true
  })
  cache.mod.writeNovelProgress('s1', 'https://example.com/a', 'https://example.com/a/1', { scrollTop: 40 })
  assert.equal(cache.mod.readCatalogSnapshot('s1', 'https://example.com/a')?.favorite, true)
  cache.mod.clearSessionCache()
  assert.equal(cache.mod.readCatalogSnapshot('s1', 'https://example.com/a'), null)
  assert.equal(cache.mod.readNovelProgress('s1', 'https://example.com/a', 'https://example.com/a/1'), null)
} finally {
  await rm(cache.dir, { recursive: true, force: true })
}

const client = await loadClientApply()
const region = document.createElement('div')
const column = document.createElement('div')
const anchor = document.createElement('div')
anchor.setAttribute('data-slot', 'sidebar.workspaces')
anchor.setAttribute('style', 'display: contents')
region.append(anchor)
const scroll = document.createElement('div')
scroll.setAttribute('data-sidebar-scrollport', '')
scroll.append(region)
column.append(scroll)
const shell = document.createElement('div')
const footer = document.createElement('div')
footer.setAttribute('data-slot', 'sidebar.settings')
footer.setAttribute('style', 'display: contents')
shell.append(column)
column.append(footer)
document.body.append(shell)

const effects = []
const slots = []
const slotDisposers = []
client.apply({
  locale: { register: () => () => {}, bind: () => key => key },
  slots: {
    inject: (_name, register) => {
      const dispose = register()
      if (typeof dispose === 'function') slotDisposers.push(dispose)
    },
    register: (descriptor, component) => {
      const item = { descriptor, component }
      slots.push(item)
      return () => {
        const index = slots.indexOf(item)
        if (index >= 0) slots.splice(index, 1)
      }
    }
  },
  get: () => null,
  effect(callback, label) {
    const dispose = callback()
    effects.push({ label, dispose: typeof dispose === 'function' ? dispose : () => {} })
  }
})
assert.equal(document.querySelector('style[data-plugin-css="taichi-dsh-media"]') != null, true)
assert.equal((document.listeners.get('dsh-activity-home') ?? new Set()).size, 1)
assert.equal(slots.length, 2)
assert.equal(effects.some(item => item.label === 'taichi-dsh-media: session'), true)
const controller = slots[0].descriptor.inject().controller
controller.open()
assert.equal(document.querySelector('[data-tdm-sidebar-host]')?.parentElement, region)
assert.equal(document.documentElement.hasAttribute('data-tdm-active'), true)

for (const item of effects.splice(0).reverse()) item.dispose()
for (const dispose of slotDisposers.splice(0).reverse()) dispose()
assert.equal(document.querySelector('style[data-plugin-css="taichi-dsh-media"]'), null)
assert.equal((document.listeners.get('dsh-activity-home') ?? new Set()).size, 0)
assert.equal(document.querySelector('[data-tdm-sidebar-host]'), null)
assert.equal(document.documentElement.hasAttribute('data-tdm-active'), false)
assert.equal(slots.length, 0)

console.log('client lifecycle cleans styles, listeners, sidebar overlay, and slots')
