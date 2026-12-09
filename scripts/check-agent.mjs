import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  TAICHI_MEDIA_SKILL_CONTENT,
  TAICHI_MEDIA_SKILL_DESCRIPTION,
  TAICHI_MEDIA_SKILL_NAME,
  buildMediaImportToolResult,
  registerMediaAgentSkill,
  registerMediaAgentTools,
  runMediaGetSourceTool,
  runMediaImportTool,
  runMediaListSourcesTool
} from '../dsh/index.js'

assert.equal(TAICHI_MEDIA_SKILL_NAME, 'taichi-media')
assert.match(TAICHI_MEDIA_SKILL_DESCRIPTION, /书籍、漫画、影视、音频/)
assert.match(TAICHI_MEDIA_SKILL_DESCRIPTION, /taichi_media_import_sources/)
assert.match(TAICHI_MEDIA_SKILL_DESCRIPTION, /taichi_media_list_sources/)
assert.match(TAICHI_MEDIA_SKILL_DESCRIPTION, /taichi_media_get_source/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /书籍（小说）、漫画（含图集和壁纸）、影视、音频/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /帮我添加这个源/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /为它写好规则，导入多阅/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /taichi_media_import_sources/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /needsConfirm/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /三层，缺一不可/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /chapterList/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /contentItems/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /搜索和发现列出书/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /搜索和发现列出漫画、图集或壁纸/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /搜索和发现列出影视/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /搜索和发现列出歌单、专辑或有声作品/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /不检查章节和内容/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /怎么修已有源/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /taichi_media_list_sources/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /taichi_media_get_source/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /必须保留原来的 `id`/)

const registered = []
const dispose = registerMediaAgentSkill({
  skills: {
    register(skill) {
      registered.push(skill)
      return () => {}
    }
  }
})
assert.equal(typeof dispose, 'function')
assert.equal(registered.length, 1)
assert.equal(registered[0].name, 'taichi-media')
assert.equal(registered[0].source, 'runtime')
assert.equal(registered[0].content, TAICHI_MEDIA_SKILL_CONTENT)
assert.equal(registered[0].invocation.modelInvocable, true)

const root = await mkdtemp(join(tmpdir(), 'duoyue-agent-'))
const toolNames = []
const disposeTools = registerMediaAgentTools({
  tools: {
    register(tool) {
      toolNames.push(tool.name)
      return () => {}
    }
  }
}, root)
assert.deepEqual(toolNames, [
  'taichi_media_list_sources',
  'taichi_media_get_source',
  'taichi_media_import_sources'
])
assert.equal(typeof disposeTools, 'function')
disposeTools()

try {
  const gated = await runMediaImportTool(root, {
    text: JSON.stringify({
      id: 'agent-plain',
      name: '未标类型',
      host: 'https://example.com'
    })
  })
  assert.equal(gated.tested, false)
  assert.equal(gated.tests.length, 0)
  assert.equal(gated.import.needsKind, true)
  assert.equal('ready' in gated.import, false)
  assert.match(gated.summary, /缺少类型/)

  const scripted = await runMediaImportTool(root, {
    text: JSON.stringify({
      id: 'agent-js',
      name: '脚本源',
      host: 'https://example.com',
      contentType: 1,
      searchUrl: '@js:keyword'
    })
  })
  assert.equal(scripted.tested, false)
  assert.equal(scripted.import.needsConfirm, true)
  assert.match(scripted.summary, /脚本/)

  const saved = await runMediaImportTool(root, {
    text: JSON.stringify({
      id: 'agent-ok',
      name: '示例小说',
      host: 'https://example.com',
      contentType: 1
    }),
    keyword: '测试'
  })
  assert.equal(saved.import.saved.length, 1)
  assert.equal('ready' in saved.import, false)
  assert.equal(Array.isArray(saved.tests), true)
  assert.match(saved.summary, /已导入/)
  // No search/discover entry → skip with stage none after auto-test.
  assert.equal(saved.tested, true)
  assert.equal(saved.tests[0].status, 'skip')
  assert.equal(saved.tests[0].stage, 'none')
  assert.equal(saved.tests[0].keyword, '测试')

  const listed = await runMediaListSourcesTool(root, { query: 'EXAMPLE.COM', kind: 'novel' })
  assert.equal(listed.total, 1)
  assert.equal(listed.sources[0].id, 'agent-ok')
  assert.equal(listed.sources[0].name, '示例小说')
  assert.equal('rule' in listed.sources[0], false)
  assert.match(listed.summary, /taichi_media_get_source/)

  const otherKind = await runMediaListSourcesTool(root, { kind: 'manga' })
  assert.equal(otherKind.total, 0)
  assert.match(otherKind.summary, /没有匹配/)

  const got = await runMediaGetSourceTool(root, { id: 'agent-ok' })
  assert.equal(got.ok, true)
  assert.equal(got.summary.id, 'agent-ok')
  assert.equal(got.rule.id, 'agent-ok')
  assert.equal(got.rule.name, '示例小说')
  assert.match(got.message, /taichi_media_import_sources/)

  const missing = await runMediaGetSourceTool(root, { id: 'missing-source' })
  assert.equal(missing.ok, false)
  assert.equal(missing.rule, undefined)
  assert.match(missing.message, /找不到/)
  assert.match(missing.message, /taichi_media_list_sources/)

  const noId = await runMediaGetSourceTool(root, {})
  assert.equal(noId.ok, false)
  assert.match(noId.message, /缺少 id/)

  await assert.rejects(
    runMediaListSourcesTool(root, { kind: 'book' }),
    /kind 必须是 manga、novel、video 或 audio/
  )

  const rebuilt = buildMediaImportToolResult(
    {
      needsConfirm: false,
      needsKind: false,
      rejected: [],
      preview: [],
      ready: [],
      saved: saved.import.saved,
      updated: 0,
      sources: saved.import.sources
    },
    saved.tests
  )
  assert.equal(rebuilt.tested, true)
  assert.equal('ready' in rebuilt.import, false)
} finally {
  await rm(root, { recursive: true, force: true })
}

console.log('check-agent: ok')
