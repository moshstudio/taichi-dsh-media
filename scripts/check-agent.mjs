import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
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
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /任一步失败就不会写入/)
assert.match(TAICHI_MEDIA_SKILL_CONTENT, /详情页有剧集，剧集能播放/)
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

  const rejected = await runMediaImportTool(root, {
    text: JSON.stringify({
      id: 'agent-gap',
      name: '缺接口',
      host: 'https://gap.example.com',
      contentType: 2
    }),
    keyword: '测试'
  })
  assert.equal(rejected.import.saved.length, 0)
  assert.equal(rejected.tested, true)
  assert.equal(rejected.tests[0].status, 'fail')
  assert.equal(rejected.tests[0].stage, 'search')
  assert.equal(rejected.tests[0].keyword, '测试')
  assert.match(rejected.summary, /未写入/)
  assert.match(rejected.import.rejected[0].reason, /没有搜索入口/)
  assert.equal((await runMediaListSourcesTool(root, { query: 'gap.example.com' })).total, 0)

  const browser = await runMediaImportTool(root, {
    text: JSON.stringify({
      id: 'agent-web',
      name: '浏览器源',
      host: 'https://web.example.com',
      contentType: 2,
      searchUrl: '@web:https://web.example.com/search?q=$keyword',
      discoverUrl: '电影::@web:https://web.example.com/list'
    })
  })
  assert.equal(browser.import.saved.length, 0)
  assert.equal(browser.tested, true)
  assert.equal(browser.tests[0].status, 'fail')
  assert.match(browser.tests[0].message, /浏览器渲染/)

  const server = createServer((request, response) => {
    const url = new URL(request.url || '/', 'http://127.0.0.1')
    const send = (body) => {
      response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' })
      response.end(JSON.stringify(body))
    }
    const origin = `http://127.0.0.1:${server.address().port}`
    if (url.pathname === '/search' || url.pathname === '/search-empty') {
      const work = url.pathname === '/search-empty' ? `${origin}/work/empty` : `${origin}/work/1`
      send({
        items: [
          { name: '演示甲', url: work },
          { name: '演示乙', url: work }
        ]
      })
      return
    }
    if (url.pathname === '/list') {
      send({
        items: [
          { name: '分类甲', url: `${origin}/work/1` },
          { name: '分类乙', url: `${origin}/work/2` }
        ]
      })
      return
    }
    if (url.pathname === '/work/empty') {
      send({ chapters: [] })
      return
    }
    if (url.pathname.startsWith('/work/')) {
      send({
        chapters: [
          { name: '第1集', url: `${origin}/play/1` },
          { name: '第2集', url: `${origin}/play/2` }
        ]
      })
      return
    }
    if (url.pathname.startsWith('/play/')) {
      send({ url: `${origin}/media/1.m3u8` })
      return
    }
    response.writeHead(404)
    response.end()
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${server.address().port}`
  const videoRule = (extra) => ({
    host: origin,
    contentType: 2,
    enableDiscover: true,
    discoverUrl: '电影::/list',
    discoverList: '$.items[*]',
    discoverName: '$.name',
    discoverResult: '$.url',
    enableSearch: true,
    searchUrl: '/search?keyword=$keyword&page=$page',
    searchList: '$.items[*]',
    searchName: '$.name',
    searchResult: '$.url',
    chapterUrl: '$result',
    chapterList: '$.chapters[*]',
    chapterName: '$.name',
    chapterResult: '$.url',
    contentUrl: '$result',
    contentItems: '$.url',
    ...extra
  })
  try {
    const saved = await runMediaImportTool(root, {
      text: JSON.stringify(videoRule({ id: 'agent-ok', name: '示例影视' })),
      keyword: '测试'
    })
    assert.equal(saved.import.saved.length, 1)
    assert.equal(saved.import.saved[0].id, 'agent-ok')
    assert.equal('ready' in saved.import, false)
    assert.equal(saved.tested, true)
    assert.equal(saved.tests[0].status, 'ok')
    assert.equal(saved.tests[0].stage, 'content')
    assert.match(saved.summary, /已写入/)
    assert.match(saved.tests[0].message, /播放/)

    const listed = await runMediaListSourcesTool(root, { query: '127.0.0.1', kind: 'video' })
    assert.equal(listed.total, 1)
    assert.equal(listed.sources[0].id, 'agent-ok')
    assert.equal(listed.sources[0].name, '示例影视')
    assert.equal('rule' in listed.sources[0], false)
    assert.match(listed.summary, /taichi_media_get_source/)

    const otherKind = await runMediaListSourcesTool(root, { kind: 'manga' })
    assert.equal(otherKind.total, 0)
    assert.match(otherKind.summary, /没有匹配/)

    const got = await runMediaGetSourceTool(root, { id: 'agent-ok' })
    assert.equal(got.ok, true)
    assert.equal(got.summary.id, 'agent-ok')
    assert.equal(got.rule.id, 'agent-ok')
    assert.equal(got.rule.name, '示例影视')
    assert.match(got.message, /taichi_media_import_sources/)

    const blocked = await runMediaImportTool(root, {
      text: JSON.stringify(videoRule({
        id: 'agent-bad',
        name: '坏详情',
        searchUrl: '/search-empty?keyword=$keyword&page=$page'
      })),
      keyword: '测试'
    })
    assert.equal(blocked.import.saved.length, 0)
    assert.equal(blocked.import.updated, 0)
    assert.equal(blocked.tests[0].status, 'fail')
    assert.equal(blocked.tests[0].stage, 'chapter')
    assert.match(blocked.tests[0].message, /没有剧集/)
    const kept = JSON.parse(await readFile(join(root, 'rules', 'agent-ok.json'), 'utf8'))
    assert.equal(kept.name, '示例影视')
    assert.equal(kept.chapterList, '$.chapters[*]')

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
    assert.match(rebuilt.summary, /整链测试通过/)
  } finally {
    await new Promise(resolve => server.close(resolve))
  }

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
} finally {
  await rm(root, { recursive: true, force: true })
}

console.log('check-agent: ok')
