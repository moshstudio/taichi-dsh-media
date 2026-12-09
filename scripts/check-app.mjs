import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  deleteSource,
  importSources,
  listSources,
  setSourceEnabled,
  loadChapters,
  loadDiscover,
  proxyMedia,
  rewritePlaylist,
  readLibrary,
  readSettings,
  searchCatalog,
  updateLibrary,
  writeSettings
} from '../dsh/index.js'

const root = await mkdtemp(join(tmpdir(), 'duoyue-app-'))

try {
  const defaults = await readSettings(root)
  assert.equal(defaults.concurrency, 4)
  const saved = await writeSettings(root, { concurrency: 99, fontSize: 'large', playbackRate: 1.25, readingBackground: 'dark', testKeyword: '  hello  ' })
  assert.equal(saved.concurrency, 8)
  assert.equal(saved.fontSize, 'large')
  assert.equal(saved.playbackRate, 1.25)
  assert.equal(saved.testKeyword, 'hello')
  const resetKeyword = await writeSettings(root, { testKeyword: '   ' })
  assert.equal(resetKeyword.testKeyword, '测试')
  assert.equal(saved.readingBackground, 'dark')
  assert.equal((await readSettings(root)).defaultSearchKind, 'all')

  const entry = {
    sourceId: 'novel-1',
    sourceName: '示例',
    kind: 'novel',
    url: 'https://example.com/book/1',
    name: '示例书',
    author: '甲',
    cover: '',
    host: 'https://example.com',
    progressName: '',
    progressUrl: ''
  }
  const favored = await updateLibrary(root, 'favorite', entry)
  assert.equal(favored.favorites.length, 1)
  assert.equal(favored.history.length, 1)
  const opened = await updateLibrary(root, 'open', { ...entry, progressName: '第1章', progressUrl: 'https://example.com/c/1' })
  assert.equal(opened.favorites[0].progressName, '第1章')
  assert.equal(opened.history[0].progressUrl, 'https://example.com/c/1')
  const cleared = await updateLibrary(root, 'unfavorite', { sourceId: entry.sourceId, url: entry.url })
  assert.equal(cleared.favorites.length, 0)
  assert.equal(cleared.history.length, 1)
  assert.equal((await readLibrary(root)).history[0].name, '示例书')

  await assert.rejects(searchCatalog(root, { keyword: '  ' }), /关键词/)
  const empty = await searchCatalog(root, { keyword: '测试', kind: 'novel', page: 2 })
  assert.equal(empty.groups.novel.length, 0)
  assert.equal(empty.errors.length, 0)
  assert.equal(empty.page, 2)
  assert.equal(empty.hasMore, false)

  const wiped = await updateLibrary(root, 'clear-history', null)
  assert.equal(wiped.history.length, 0)
  const again = await updateLibrary(root, 'open', { ...entry, progressName: '第2章', progressUrl: 'https://example.com/c/2' })
  assert.equal(again.history.length, 1)
  const removed = await updateLibrary(root, 'remove-history', { sourceId: entry.sourceId, url: entry.url })
  assert.equal(removed.history.length, 0)

  await importSources(root, JSON.stringify({
    id: 'web-1',
    name: '浏览器源',
    host: 'https://web.example.com',
    contentType: 1,
    searchUrl: '@web:https://web.example.com'
  }), {})
  assert.equal((await listSources(root)).find(source => source.id === 'web-1').enabled, false)
  await setSourceEnabled(root, 'web-1', true)
  const blocked = await searchCatalog(root, { keyword: '测试' })
  assert.equal(blocked.groups.novel.length, 0)
  assert.equal(blocked.errors.some(error => /浏览器/.test(error.message)), false)
  await assert.rejects(loadChapters(root, 'web-1', 'https://web.example.com/1'), /浏览器/)
  await assert.rejects(loadChapters(root, 'missing', 'https://example.com/1'), /找不到/)
  await assert.rejects(proxyMedia(root, 'web-1', 'http://127.0.0.1/secret', null), /不能访问/)
  const rewritten = rewritePlaylist([
    '#EXTM3U',
    '#EXT-X-KEY:METHOD=AES-128,URI="key.key"',
    '#EXTINF:10,',
    'seg.ts',
    'https://cdn.example.com/low.m3u8',
    '/api/taichi-dsh-media/media?sourceId=src-1&url=https%3A%2F%2Fcdn.example.com%2Fkeep.ts'
  ].join('\n'), 'https://cdn.example.com/vod/index.m3u8', 'src-1')
  assert.match(rewritten, /URI="\/api\/taichi-dsh-media\/media\?sourceId=src-1&url=https%3A%2F%2Fcdn\.example\.com%2Fvod%2Fkey\.key"/)
  assert.match(rewritten, /sourceId=src-1&url=https%3A%2F%2Fcdn\.example\.com%2Fvod%2Fseg\.ts/)
  assert.match(rewritten, /sourceId=src-1&url=https%3A%2F%2Fcdn\.example\.com%2Flow\.m3u8/)
  assert.match(rewritten, /\/api\/taichi-dsh-media\/media\?sourceId=src-1&url=https%3A%2F%2Fcdn\.example\.com%2Fkeep\.ts/)

  await importSources(root, JSON.stringify({
    id: 'plain-page',
    name: '普通小说',
    host: 'https://plain.example.com',
    contentType: 1,
    searchUrl: 'https://plain.example.com/search?q=$keyword',
    chapterUrl: 'https://plain.example.com/book'
  }), {})
  const secondPage = await searchCatalog(root, { keyword: '测试', page: 2 })
  assert.equal(secondPage.groups.novel.length, 0)
  assert.equal(secondPage.hasMore, false)
  const laterChapters = await loadChapters(root, 'plain-page', 'https://plain.example.com/book', 2)
  assert.deepEqual(laterChapters.chapters, [])
  assert.equal(laterChapters.hasMore, false)
  const laterDiscover = await loadDiscover(root, 'plain-page', 'https://plain.example.com/list', 2)
  assert.deepEqual(laterDiscover.items, [])
  assert.equal(laterDiscover.hasMore, false)

  await updateLibrary(root, 'favorite', { ...entry, sourceId: 'plain-page', name: '待删' })
  const left = await deleteSource(root, 'plain-page')
  assert.equal(left.some(source => source.id === 'plain-page'), false)
  assert.equal((await listSources(root)).some(source => source.id === 'plain-page'), false)
  assert.equal((await readLibrary(root)).favorites.some(item => item.sourceId === 'plain-page'), false)

  console.log('app checks passed')
} finally {
  await rm(root, { recursive: true, force: true })
}
