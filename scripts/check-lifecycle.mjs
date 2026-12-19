import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { apply } from '../dsh/index.js'

const patchText = await readFile(join(fileURLToPath(new URL('..', import.meta.url)), 'cordis.patch.yml'), 'utf8')
assert.equal(patchText.includes('config:'), false)
assert.equal(patchText.includes('!!js'), false)
assert.match(patchText, /id: taichi-dsh-media/)
assert.match(patchText, /name: taichi-dsh-media/)

function openPluginHost({ services = {}, warnings = [] } = {}) {
  const effects = []
  const logger = {
    warn(...args) { warnings.push(args.map(part => String(part)).join(' ')) },
    info() {}
  }
  function effect(factory, label) {
    const dispose = factory()
    effects.push({ label, dispose: typeof dispose === 'function' ? dispose : () => {} })
  }
  const ctx = {
    logger,
    get(name) { return services[name] },
    inject(deps, callback) {
      if (deps.some(name => services[name] == null)) return
      callback({
        logger,
        get: name => services[name],
        webServer: services.webServer,
        skills: services.skills,
        tools: services.tools,
        effect
      })
    },
    effect
  }
  return {
    ctx,
    effects,
    disable() {
      for (const item of effects.splice(0).reverse()) item.dispose()
    },
    disableLabel(label) {
      const index = effects.findIndex(item => item.label === label)
      if (index < 0) throw new Error(`missing effect ${label}`)
      effects.splice(index, 1)[0].dispose()
    }
  }
}

const skills = []
const tools = []
const routes = new Map()
const host = openPluginHost({
  services: {
    skills: {
      register(skill) {
        skills.push(skill)
        return () => {
          const index = skills.indexOf(skill)
          if (index >= 0) skills.splice(index, 1)
        }
      }
    },
    tools: {
      register(tool) {
        tools.push(tool)
        return () => {
          const index = tools.indexOf(tool)
          if (index >= 0) tools.splice(index, 1)
        }
      }
    },
    webServer: {
      register(route) {
        routes.set(route.path, route)
        return () => { routes.delete(route.path) }
      }
    }
  }
})

apply(host.ctx, { root: 'data' })
assert.equal(skills.length, 1)
assert.deepEqual(tools.map(tool => tool.name), [
  'taichi_media_list_sources',
  'taichi_media_get_source',
  'taichi_media_import_sources'
])
assert.equal(routes.has('/api/taichi-dsh-media/sources'), true)
assert.equal(routes.has('/api/taichi-dsh-media/search'), true)

host.disableLabel('taichi-dsh-media: skill')
assert.equal(skills.length, 0)
assert.equal(tools.length, 3)
assert.equal(routes.has('/api/taichi-dsh-media/sources'), true)

host.disableLabel('taichi-dsh-media: tools')
assert.equal(tools.length, 0)
assert.equal(routes.has('/api/taichi-dsh-media/search'), true)

host.disableLabel('taichi-dsh-media: /api/taichi-dsh-media/sources')
assert.equal(routes.has('/api/taichi-dsh-media/sources'), false)
assert.equal(routes.has('/api/taichi-dsh-media/search'), true)

let release
const req = {
  method: 'POST',
  url: '/api/taichi-dsh-media/sources/batch',
  headers: {},
  async *[Symbol.asyncIterator]() {
    await new Promise(resolve => { release = resolve })
    yield Buffer.from('not-json')
  }
}
const res = {
  headersSent: false,
  writableEnded: false,
  writeHead() { this.headersSent = true },
  end() { this.writableEnded = true }
}
const pending = routes.get('/api/taichi-dsh-media/sources/batch').handler(req, res)
host.disable()
release()
await pending
assert.equal(res.headersSent, false)
assert.equal(routes.size, 0)

const idle = openPluginHost()
assert.doesNotThrow(() => apply(idle.ctx, { root: 'data' }))
assert.equal(idle.effects.length, 0)

const warnings = []
const stuck = []
const blunt = openPluginHost({
  warnings,
  services: {
    webServer: {
      register(route) { stuck.push(route.path) }
    }
  }
})
apply(blunt.ctx, { root: 'data' })
blunt.disableLabel('taichi-dsh-media: /api/taichi-dsh-media/sources')
assert.equal(stuck.includes('/api/taichi-dsh-media/sources'), true)
const text = warnings.join('\n')
assert.match(text, /did not return a disposer/)
assert.match(text, /stayed registered after disable/)

const previousHome = process.env.DSH_HOME
const homeRoutes = new Map()
const homeHost = openPluginHost({
  services: {
    webServer: {
      register(route) {
        homeRoutes.set(route.path, route)
        return () => { homeRoutes.delete(route.path) }
      }
    }
  }
})
try {
  process.env.DSH_HOME = join('tmp-dsh-home')
  apply(homeHost.ctx, {})
  assert.equal(homeRoutes.has('/api/taichi-dsh-media/sources'), true)
  homeHost.disable()
  assert.equal(homeRoutes.size, 0)

  delete process.env.DSH_HOME
  const missing = openPluginHost({ services: { webServer: { register: () => () => {} } } })
  assert.throws(() => apply(missing.ctx, {}), /config\.root or DSH_HOME is required/)
} finally {
  if (previousHome === undefined) delete process.env.DSH_HOME
  else process.env.DSH_HOME = previousHome
}
