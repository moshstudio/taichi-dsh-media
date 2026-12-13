import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { encodeRule } from '@any-reader/rule-utils'
import {
  applySourceOrder,
  deleteSource,
  exportRules,
  importSources,
  listSources,
  moveVisibleId,
  nudgeVisibleId,
  reorderSources,
  setSourceEnabled,
  setSourceKind,
  testSources
} from '../dsh/index.js'

const root = await mkdtemp(join(tmpdir(), 'duoyue-'))

try {
  const novel = JSON.stringify({
    id: 'novel-1',
    name: '示例小说',
    host: 'https://novel.example.com',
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
    host: 'https://wall.example.com',
    contentType: 0,
    group: '壁纸'
  })
  const savedGallery = await importSources(root, gallery, {})
  assert.equal(savedGallery.saved[0].kind, 'manga')

  const missing = JSON.stringify({ id: 'plain-1', name: '未标类型', host: 'https://audio.example.com' })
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
    host: 'https://video.example.com',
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
    host: 'https://web.example.com',
    contentType: 0,
    searchUrl: '@web:https://web.example.com'
  })
  const marked = await importSources(root, browser, {})
  assert.equal(marked.saved[0].browserRequired, true)
  assert.equal(marked.saved[0].enabled, false)
  assert.equal(marked.needsConfirm, false)

  const rejected = await importSources(root, JSON.stringify({
    id: 'rss-1', name: '订阅', host: 'https://rss.example.com', contentType: 4
  }), {})
  assert.equal(rejected.saved.length, 0)
  assert.match(rejected.rejected[0].reason, /不支持/)

  const more = await importSources(root, JSON.stringify({
    id: 'more-1', name: '更多小说', host: 'https://more.example.com', contentType: 5
  }), {})
  assert.equal(more.saved[0].kind, 'novel')
  assert.equal(JSON.parse(await readFile(join(root, 'rules', 'more-1.json'), 'utf8')).contentType, 5)

  await setSourceEnabled(root, 'novel-1', false)
  const again = await importSources(root, novel, {})
  assert.equal(again.saved[0].enabled, false)

  const encoded = encodeRule({
    id: 'eso-1',
    name: '压缩漫画',
    host: 'https://eso.example.com',
    contentType: 0
  })
  const decoded = await importSources(root, encoded, {})
  assert.equal(decoded.saved[0].id, 'eso-1')
  assert.equal(decoded.saved[0].kind, 'manga')

  const { createServer } = await import('node:http')
  const hosted = JSON.stringify({ id: 'from-url', name: '链接导入', host: 'https://from-url.example.com', contentType: 1 })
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
    { id: 'ok-1', name: '正常小说', host: 'https://ok1.example.com', contentType: 1 },
    'not-a-rule',
    { id: 'ok-2', name: '正常漫画', host: 'https://ok2.example.com', contentType: 0 }
  ])
  const soft = await importSources(root, mixed, {})
  assert.equal(soft.saved.length, 2)
  assert.equal(soft.rejected.length, 1)
  assert.match(soft.rejected[0].reason, /不是亦搜规则/)

  const held = JSON.stringify([
    { id: 'keep-1', name: '保留', host: 'https://keep.example.com', contentType: 1 },
    { id: 'need-kind', name: '缺类型', host: 'https://need-kind.example.com' },
    { id: 'need-js', name: '待确认', host: 'https://need-js.example.com', contentType: 2, searchUrl: '@js:return []' }
  ])
  const partial = await importSources(root, held, {})
  assert.equal(partial.saved.length, 0)
  assert.equal(partial.needsKind, true)
  assert.equal(partial.needsConfirm, true)
  assert.equal(partial.updated, 0)
  await assert.rejects(readFile(join(root, 'rules', 'keep-1.json'), 'utf8'))
  const finished = await importSources(root, held, { kind: 'novel', confirmed: true })
  assert.equal(finished.saved.length, 3)
  assert.equal(finished.needsKind, false)
  assert.equal(finished.needsConfirm, false)

  const replaced = await importSources(root, JSON.stringify({
    id: 'keep-1', name: '保留', host: 'https://keep.example.com', contentType: 1
  }), {})
  assert.equal(replaced.preview[0].replacing, true)
  assert.equal(replaced.preview[0].willAdd, false)
  assert.equal(replaced.updated, 1)

  // No id, but host+kind already exists as plain-1 (audio) → update, do not create another.
  const fresh = await importSources(root, JSON.stringify({
    name: '没有编号', host: 'https://audio.example.com/', contentType: 3
  }), {})
  assert.equal(fresh.preview[0].willAdd, false)
  assert.equal(fresh.preview[0].replacing, true)
  assert.equal(fresh.updated, 1)
  assert.equal(fresh.saved[0].id, 'plain-1')

  // Different explicit id, same host+kind as novel-1 → reuse novel-1, avoid duplicates.
  const freshId = await importSources(root, JSON.stringify({
    id: 'brand-new', name: '新编号', host: 'https://novel.example.com/', contentType: 1
  }), {})
  assert.equal(freshId.preview[0].willAdd, false)
  assert.equal(freshId.preview[0].replacing, true)
  assert.equal(freshId.saved[0].id, 'novel-1')
  assert.equal(freshId.updated, 1)

  // Truly new host → create.
  const anotherHost = await importSources(root, JSON.stringify({
    id: 'other-1', name: '另一站', host: 'https://other.example.com', contentType: 1
  }), {})
  assert.equal(anotherHost.preview[0].willAdd, true)
  assert.equal(anotherHost.saved[0].id, 'other-1')

  const bom = await importSources(root, `\uFEFF${JSON.stringify({
    id: 'bom-1', name: 'BOM', host: 'https://bom.example.com', contentType: 0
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

  const probed = await testSources(root, { ids: ['novel-1', 'web-1'], keyword: 'demo' })
  assert.equal(probed.results.length, 2)
  assert.ok(['ok', 'fail', 'skip'].includes(probed.results.find(item => item.id === 'novel-1').status))
  assert.equal(probed.results.find(item => item.id === 'web-1').status, 'skip')
  await assert.rejects(testSources(root, { ids: [] }), /指定/)

  const sources = await listSources(root)
  assert.equal(sources.some(source => source.kind === 'image'), false)
  assert.equal(sources.find(source => source.id === 'novel-1').enabled, false)

  assert.deepEqual(moveVisibleId(['a', 'b', 'c'], 'a', 'c', 'after'), ['b', 'c', 'a'])
  assert.deepEqual(nudgeVisibleId(['a', 'b', 'c'], 'b', -1), ['b', 'a', 'c'])
  assert.deepEqual(
    applySourceOrder(
      [{ id: 'm1' }, { id: 'n1' }, { id: 'm2' }, { id: 'n2' }],
      ['m2', 'm1']
    ).map(item => item.id),
    ['m2', 'n1', 'm1', 'n2']
  )

  await importSources(root, JSON.stringify([
    { id: 'order-v1', name: '影视甲', host: 'https://order-v1.example.com', contentType: 2 },
    { id: 'order-n1', name: '小说甲', host: 'https://order-n1.example.com', contentType: 1 },
    { id: 'order-v2', name: '影视乙', host: 'https://order-v2.example.com', contentType: 2 },
    { id: 'order-n2', name: '小说乙', host: 'https://order-n2.example.com', contentType: 1 }
  ]), {})
  const beforeOrder = (await listSources(root)).map(source => source.id)
  assert.ok(beforeOrder.includes('order-v1') && beforeOrder.includes('order-v2'))
  const reordered = await reorderSources(root, ['order-v2', 'order-v1'])
  const afterOrder = reordered.map(source => source.id)
  const videoSlots = afterOrder.filter(id => id === 'order-v1' || id === 'order-v2')
  assert.deepEqual(videoSlots, ['order-v2', 'order-v1'])
  const novelSlots = afterOrder.filter(id => id === 'order-n1' || id === 'order-n2')
  assert.deepEqual(novelSlots, beforeOrder.filter(id => id === 'order-n1' || id === 'order-n2'))
  await assert.rejects(reorderSources(root, ['missing-id']), /找不到/)
  await assert.rejects(reorderSources(root, []), /调整顺序/)

  console.log(`import checks passed (${(await listSources(root)).length} sources)`)
} finally {
  await rm(root, { recursive: true, force: true })
}
