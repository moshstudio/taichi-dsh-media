import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImportError, isMediaKind, type MediaKind } from './import-rule.ts'

export interface ShelfEntry {
  sourceId: string
  sourceName: string
  kind: MediaKind
  url: string
  name: string
  author: string
  cover: string
  host: string
  progressName: string
  progressUrl: string
  openedAt: string
}

export interface LibraryFile {
  favorites: ShelfEntry[]
  history: ShelfEntry[]
}

const FILE = 'library.json'
const HISTORY_LIMIT = 100

export async function readLibrary(root: string): Promise<LibraryFile> {
  await mkdir(root, { recursive: true })
  try {
    const raw = await readFile(join(root, FILE), 'utf8')
    const parsed = JSON.parse(raw) as Partial<LibraryFile>
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter(isEntry) : [],
      history: Array.isArray(parsed.history) ? parsed.history.filter(isEntry) : []
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { favorites: [], history: [] }
    throw error
  }
}

export async function dropSourceEntries(root: string, sourceId: string): Promise<LibraryFile> {
  const library = await readLibrary(root)
  library.favorites = library.favorites.filter(item => item.sourceId !== sourceId)
  library.history = library.history.filter(item => item.sourceId !== sourceId)
  await writeFile(join(root, FILE), `${JSON.stringify(library, null, 2)}\n`, 'utf8')
  return library
}

let libraryQueue: Promise<void> = Promise.resolve()

export function updateLibrary(root: string, action: unknown, payload: unknown): Promise<LibraryFile> {
  const run = libraryQueue.then(() => writeLibraryUpdate(root, action, payload))
  libraryQueue = run.then(() => undefined, () => undefined)
  return run
}

async function writeLibraryUpdate(root: string, action: unknown, payload: unknown): Promise<LibraryFile> {
  const library = await readLibrary(root)
  if (action === 'clear-history') {
    library.history = []
  } else if (action === 'remove-history' || action === 'unfavorite') {
    const key = entryKey(requireKey(payload))
    if (action === 'remove-history') library.history = library.history.filter(item => entryKey(item) !== key)
    else library.favorites = library.favorites.filter(item => entryKey(item) !== key)
  } else if (action === 'favorite' || action === 'open' || action === 'visit') {
    const incoming = normalizeEntry(payload)
    const key = entryKey(incoming)
    const previous = [...library.favorites, ...library.history].find(item => entryKey(item) === key)
    const entry = action === 'open' || incoming.progressUrl
      ? incoming
      : {
          ...incoming,
          progressName: previous?.progressName || '',
          progressUrl: previous?.progressUrl || ''
        }
    if (action === 'favorite') library.favorites = upsert(library.favorites, entry)
    if (action === 'open') {
      library.favorites = library.favorites.map(item => entryKey(item) === key ? { ...item, ...incoming } : item)
    }
    library.history = upsert(library.history, entry).slice(0, HISTORY_LIMIT)
  } else {
    throw new ImportError('无法更新收藏。')
  }
  await writeFile(join(root, FILE), `${JSON.stringify(library, null, 2)}\n`, 'utf8')
  return library
}

function upsert(list: ShelfEntry[], entry: ShelfEntry) {
  const key = entryKey(entry)
  return [entry, ...list.filter(item => entryKey(item) !== key)]
}

function requireKey(payload: unknown): Pick<ShelfEntry, 'sourceId' | 'url'> {
  const record = asRecord(payload)
  const sourceId = stringField(record.sourceId)
  const url = stringField(record.url)
  if (!sourceId || !url) throw new ImportError('请指定条目。')
  return { sourceId, url }
}

function normalizeEntry(payload: unknown): ShelfEntry {
  const record = asRecord(payload)
  const sourceId = stringField(record.sourceId)
  const url = stringField(record.url)
  const name = stringField(record.name)
  if (!sourceId || !url || !name) throw new ImportError('收藏条目不完整。')
  if (!isMediaKind(record.kind)) throw new ImportError('收藏条目类型不正确。')
  return {
    sourceId,
    sourceName: stringField(record.sourceName),
    kind: record.kind,
    url,
    name,
    author: stringField(record.author),
    cover: stringField(record.cover),
    host: stringField(record.host),
    progressName: stringField(record.progressName),
    progressUrl: stringField(record.progressUrl),
    openedAt: new Date().toISOString()
  }
}

function asRecord(payload: unknown): Record<string, unknown> {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new ImportError('收藏数据不正确。')
  return payload as Record<string, unknown>
}

function stringField(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function entryKey(entry: { sourceId: string, url: string }) {
  return `${entry.sourceId}\n${entry.url}`
}

function isEntry(value: unknown): value is ShelfEntry {
  if (!value || typeof value !== 'object') return false
  const entry = value as Partial<ShelfEntry>
  return typeof entry.sourceId === 'string'
    && typeof entry.url === 'string'
    && typeof entry.name === 'string'
    && isMediaKind(entry.kind)
}
