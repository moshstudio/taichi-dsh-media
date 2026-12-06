import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { encodeRule } from '@any-reader/rule-utils'
import { importSources, listSources, setSourceEnabled } from '../dsh/index.js'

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

  await assert.rejects(importSources(root, 'https://example.com/rules.json', {}), /不要只粘贴链接/)

  const sources = await listSources(root)
  assert.equal(sources.some(source => source.kind === 'image'), false)
  assert.equal(sources.find(source => source.id === 'novel-1').enabled, false)
  console.log(`import checks passed (${sources.length} sources)`)
} finally {
  await rm(root, { recursive: true, force: true })
}
