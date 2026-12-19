import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { createRuleManager } from '@any-reader/core'
import type { Rule } from '@any-reader/rule-utils'

const ANY_READER_TIMEOUT_MS = 6_000
const RULE_HTTP_TIMEOUT_MS = 10_000

type VmContext = Record<string | symbol, unknown>

type RuleEngine = {
  init: () => void
  setEnvironment: (env?: Record<string, unknown>) => void
  VMCtx?: VmContext
  __tdmPatched?: boolean
}

type AxiosPrototype = {
  _request?: (configOrUrl: unknown, config?: unknown) => Promise<unknown>
  __tdmTimeout?: boolean
}

let prepared = false

/**
 * Rule scripts share any-reader's VM. Two of its defaults can take the desktop
 * host down, or stall playback, without the host itself doing anything wrong:
 * http.get returns a promise that a synchronous script never awaits, and the
 * axios instance aborts at 6s. An unhandled rejection is what dsh reports as
 * a fatal load failure. Catch those rejections on the promise, and only raise
 * that 6s instance to 10s.
 *
 * The bundled core imports axios from this plugin. require('axios') is a
 * separate CJS bundle, so the timeout patch has to land on the ESM prototype
 * as well. Resolve it from this file, which is the plugin entry after build.
 */
export function prepareRuleRuntime() {
  if (prepared) return
  prepared = true
  relaxAnyReaderTimeout()
  const probe = createRuleManager({
    id: 'tdm-rule-runtime',
    name: 'tdm-rule-runtime',
    host: 'https://example.com'
  } as Rule)
  const engine = (probe as unknown as { analyzerManager?: { JSEngine?: RuleEngine } }).analyzerManager?.JSEngine
  // After HMR the plugin module is new (`prepared` is false) while the engine
  // object may still carry the previous wrap. `__tdmPatched` keeps that wrap once.
  if (!engine || engine.__tdmPatched || typeof engine.init !== 'function' || typeof engine.setEnvironment !== 'function') return
  const nativeInit = engine.init
  const nativeSet = engine.setEnvironment
  engine.init = function init() {
    nativeInit.call(engine)
    arm(engine.VMCtx)
  }
  engine.setEnvironment = function setEnvironment(env?: Record<string, unknown>) {
    nativeSet.call(engine, env)
    // The engine builds http inside init, which runs before the rule is stored.
    // Rebuild once the rule object is actually assigned, so http closes over it.
    if (env && Object.prototype.hasOwnProperty.call(env, 'rule')) {
      nativeInit.call(engine)
      arm(engine.VMCtx)
    }
  }
  engine.__tdmPatched = true
}

function arm(ctx: VmContext | undefined) {
  if (!ctx) return
  ctx.AbortSignal = AbortSignal
  guardHttp(ctx)
}

function guardHttp(ctx: VmContext) {
  const raw = asHttp(ctx.http)
  if (!raw || raw.__tdmGuarded) return
  const guarded = guardFunction(raw)
  const get = asHttp(raw.get)
  guarded.get = get ? guardFunction(get) : guarded
  guarded.__tdmGuarded = true
  ctx.http = guarded
  const internal = asHttp(ctx.__http__)
  if (internal && !internal.__tdmGuarded) {
    const wrapped = guardFunction(internal)
    wrapped.__tdmGuarded = true
    ctx.__http__ = wrapped
  }
}

function asHttp(value: unknown): HttpFn | null {
  return typeof value === 'function' ? value as HttpFn : null
}

function guardFunction(fn: HttpFn): HttpFn {
  const guarded: HttpFn = function guardedHttp(this: unknown, ...args: unknown[]) {
    try {
      return hold(fn.apply(this, args))
    } catch (error) {
      return hold(Promise.reject(error))
    }
  }
  return guarded
}

function hold(pending: unknown) {
  if (pending && typeof (pending as Promise<unknown>).then === 'function') {
    // A second handler keeps the rejection visible to awaiters, and stops it
    // from becoming an unhandled rejection if the script never awaits.
    ;(pending as Promise<unknown>).then(() => {}, () => {})
  }
  return pending
}

type HttpFn = {
  (this: unknown, ...args: unknown[]): unknown
  get?: HttpFn | ((...args: unknown[]) => unknown)
  __tdmGuarded?: boolean
}

function relaxAnyReaderTimeout() {
  let requireHere: NodeRequire
  try {
    requireHere = createRequire(import.meta.url)
  } catch {
    return
  }
  const copies: unknown[] = []
  try {
    const pkgPath = requireHere.resolve('axios/package.json')
    const loaded = requireHere(join(dirname(pkgPath), 'index.js')) as { default?: unknown }
    copies.push(loaded)
    if (loaded?.default) copies.push(loaded.default)
  } catch {
    // Older Node cannot require the ESM entry. The CJS copy below is the fallback.
  }
  try {
    copies.push(requireHere('axios'))
  } catch {
    // axios is optional at patch time; a missing module just leaves the 6s default.
  }
  for (const axios of copies) patchAxiosTimeout(axios)
}

function patchAxiosTimeout(axios: unknown) {
  const proto = (axios as { Axios?: { prototype: AxiosPrototype } } | null)?.Axios?.prototype
  if (!proto || proto.__tdmTimeout || typeof proto._request !== 'function') return
  const original = proto._request
  proto._request = function request(this: { defaults?: { timeout?: number } }, configOrUrl: unknown, config?: unknown) {
    const defaults = this?.defaults
    if (defaults && defaults.timeout === ANY_READER_TIMEOUT_MS) defaults.timeout = RULE_HTTP_TIMEOUT_MS
    const direct = (typeof configOrUrl === 'string' ? config : configOrUrl) as { timeout?: number } | undefined
    if (direct && direct.timeout === ANY_READER_TIMEOUT_MS) direct.timeout = RULE_HTTP_TIMEOUT_MS
    return original.call(this, configOrUrl, config)
  }
  proto.__tdmTimeout = true
}
