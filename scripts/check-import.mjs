import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { encodeRule } from '@any-reader/rule-utils'
import { deleteSource, exportRules, importSources, listSources, setSourceEnabled, setSourceKind } from '../dsh/index.js'

const root = await mkdtemp(join(tmpdir(), 'duoyue-'))

try {
  const novel = JSON.stringify({
    id: 'novel-1',
    name: '示例小说',
    host: 'https://example.com',
    contentType: 1,
    author: '甲'
  })
  const savedNovel = await importSources(root, novel, {})
  assert.equal(savedNovel.saved[0].kind, 'novel')
  assert.equal(savedNovel.saved[0].enabled, true)
  assert.equal(JSON.parse(await readFile(join(root, 'rules', 'novel-1.json'), 'utf8')).contentType, 1)

  const gallery = JSON.stringify({
    id: 'wall-1',
    name: '示例壁纸',
    host: 'https://example.com',
    contentType: 0,
    group: '壁纸'
  })
  const savedGallery = await importSources(root, gallery, {})
  assert.equal(savedGallery.saved[0].kind, 'manga')

  const missing = JSON.stringify({ id: 'plain-1', name: '未标类型', host: 'https://example.com' })
  const needsKind = await importSources(root, missing, {})
  assert.equal(needsKind.needsKind, true)
  assert.equal(needsKind.saved.length, 0)
  await assert.rejects(readFile(join(root, 'rules', 'plain-1.json'), 'utf8'))
  const chosen = await importSources(root, missing, { kind: 'audio' })
  assert.equal(chosen.saved[0].kind, 'audio')
  assert.equal(JSON.parse(await readFile(join(root, 'rules', 'plain-1.json'), 'utf8')).contentType, 3)

  const scripted = JSON.stringify({
    id: 'js-1',
    name: '脚本源',
    host: 'https://example.com',
    contentType: 2,
    searchUrl: '@js:keyword'
  })
  const blocked = await importSources(root, scripted, {})
  assert.equal(blocked.needsConfirm, true)
  assert.equal(blocked.saved.length, 0)
  const allowed = await importSources(root, scripted, { confirmed: true })
  assert.equal(allowed.saved[0].hasScript, true)
  assert.equal(allowed.saved[0].kind, 'video')

  const browser = JSON.stringify({
    id: 'web-1',
    name: '浏览器源',
    host: 'https://example.com',
    contentType: 0,
    searchUrl: '@web:https://example.com'
  })
  const marked = await importSources(root, browser, {})
  assert.equal(marked.saved[0].browserRequired, true)
  assert.equal(marked.saved[0].enabled, false)
  assert.equal(marked.needsConfirm, false)

  const rejected = await importSources(root, JSON.stringify({
    id: 'rss-1', name: '订阅', host: 'https://example.com', contentType: 4
  }), {})
  assert.equal(rejected.saved.length, 0)
  assert.match(rejected.rejected[0].reason, /不支持/)

  const more = await importSources(root, JSON.stringify({
    id: 'more-1', name: '更多小说', host: 'https://example.com', contentType: 5
  }), {})
  assert.equal(more.saved[0].kind, 'novel')
  assert.equal(JSON.parse(await readFile(join(root, 'rules', 'more-1.json'), 'utf8')).contentType, 5)

  await setSourceEnabled(root, 'novel-1', false)
  const again = await importSources(root, novel, {})
  assert.equal(again.saved[0].enabled, false)

  const encoded = encodeRule({
    id: 'eso-1',
    name: '压缩漫画',
    host: 'https://example.com',
    contentType: 0
  })
  const decoded = await importSources(root, encoded, {})
  assert.equal(decoded.saved[0].id, 'eso-1')
  assert.equal(decoded.saved[0].kind, 'manga')

  const { createServer } = await import('node:http')
  const hosted = JSON.stringify({ id: 'from-url', name: '链接导入', host: 'https://example.com', contentType: 1 })
  const server = createServer((_req, response) => {
    response.writeHead(200, { 'content-type': 'application/json' })
    response.end(hosted)
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  const port = typeof address === 'object' && address ? address.port : 0
  try {
    const fromUrl = await importSources(root, `http://127.0.0.1:${port}/rules.json`, {})
    assert.equal(fromUrl.saved[0].id, 'from-url')
    assert.equal(fromUrl.saved[0].kind, 'novel')
  } finally {
    await new Promise(resolve => server.close(resolve))
  }
  await assert.rejects(importSources(root, 'ftp://example.com/rules.json', {}), /格式不支持/)

  const mixed = JSON.stringify([
    { id: 'ok-1', name: '正常小说', host: 'https://example.com', contentType: 1 },
    'not-a-rule',
    { id: 'ok-2', name: '正常漫画', host: 'https://example.com', contentType: 0 }
  ])
  const soft = await importSources(root, mixed, {})
  assert.equal(soft.saved.length, 2)
  assert.equal(soft.rejected.length, 1)
  assert.match(soft.rejected[0].reason, /不是亦搜规则/)

  const held = JSON.stringify([
    { id: 'keep-1', name: '保留', host: 'https://example.com', contentType: 1 },
    { id: 'need-kind', name: '缺类型', host: 'https://example.com' },
    { id: 'need-js', name: '待确认', host: 'https://example.com', contentType: 2, searchUrl: '@js:return []' }
  ])
  const partial = await importSources(root, held, {})
  assert.equal(partial.saved.length, 1)
  assert.equal(partial.saved[0].id, 'keep-1')
  assert.equal(partial.needsKind, true)
  assert.equal(partial.needsConfirm, true)
  assert.equal(partial.updated, 0)

  const replaced = await importSources(root, JSON.stringify({
    id: 'keep-1', name: '保留', host: 'https://example.com', contentType: 1
  }), {})
  assert.equal(replaced.preview[0].replacing, true)
  assert.equal(replaced.updated, 1)

  const fresh = await importSources(root, JSON.stringify({
    name: '没有编号', host: 'https://example.com', contentType: 3
  }), {})
  assert.equal(fresh.preview[0].willAdd, true)
  assert.equal(fresh.updated, 0)

  const bom = await importSources(root, `\uFEFF${JSON.stringify({
    id: 'bom-1', name: 'BOM', host: 'https://example.com', contentType: 0
  })}`, {})
  assert.equal(bom.saved[0].id, 'bom-1')

  const changed = await setSourceKind(root, 'keep-1', 'audio')
  assert.equal(changed.find(source => source.id === 'keep-1').kind, 'audio')
  const exported = await exportRules(root, ['keep-1'])
  assert.equal(exported[0].contentType, 3)

  await rm(join(root, 'rules', 'novel-1.json'))
  await mkdir(join(root, 'rules', 'novel-1.json'))
  await assert.rejects(deleteSource(root, 'novel-1'))
  assert.equal((await listSources(root)).some(source => source.id === 'novel-1'), true)
  await rm(join(root, 'rules', 'novel-1.json'), { recursive: true })

  const sources = await listSources(root)
  assert.equal(sources.some(source => source.kind === 'image'), false)
  assert.equal(sources.find(source => source.id === 'novel-1').enabled, false)
  console.log(`import checks passed (${sources.length} sources)`)
} finally {
  await rm(root, { recursive: true, force: true })
}
