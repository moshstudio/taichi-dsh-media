import assert from 'node:assert/strict'
import http from 'node:http'
import net from 'node:net'
import { createRuleManager, prepareRuleRuntime } from '../dsh/index.js'

const rejected = []
process.on('unhandledRejection', error => {
  rejected.push(error instanceof Error ? error.message : String(error))
})

prepareRuleRuntime()

const manager = createRuleManager({
  id: 'tdm-guard',
  name: 'guard',
  host: 'http://127.0.0.1:9'
})
const engine = manager.analyzerManager.JSEngine
const patchedInit = engine.init
const patchedSet = engine.setEnvironment
prepareRuleRuntime()
assert.equal(engine.init, patchedInit)
assert.equal(engine.setEnvironment, patchedSet)
assert.equal(engine.__tdmPatched, true)
const ignored = await engine.evaluate('http.get("http://127.0.0.1:1/"); "ok"')
assert.equal(ignored, 'ok')
await assert.rejects(
  engine.evaluate('http.get("http://127.0.0.1:1/")'),
  /ECONNREFUSED|connect|fetch|timeout|network/i
)

const timeouts = []
const nativeSetTimeout = net.Socket.prototype.setTimeout
net.Socket.prototype.setTimeout = function setTimeout(ms, onTimeout) {
  timeouts.push(ms)
  return nativeSetTimeout.call(this, ms, onTimeout)
}
const server = http.createServer((_req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain' })
  res.end('ok')
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const { port } = server.address()
try {
  const body = await engine.evaluate(`http.get("http://127.0.0.1:${port}/")`)
  assert.equal(body, 'ok')
} finally {
  net.Socket.prototype.setTimeout = nativeSetTimeout
  await new Promise(resolve => server.close(resolve))
}
assert.ok(timeouts.includes(10_000), `rule http still timed out at ${timeouts.join(', ') || 'unset'}ms`)

await new Promise(resolve => setTimeout(resolve, 500))
assert.deepEqual(rejected, [], `rule http leaked: ${rejected.join(' | ')}`)
console.log('rule runtime keeps failed http.get inside the plugin')
