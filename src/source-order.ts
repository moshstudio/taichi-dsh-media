/**
 * Source list order helpers shared by the rules page and sources API.
 * Visible-subset reorder (type / status / search filters) merges back into the
 * full list without disturbing items that are not currently shown.
 */

export type DropEdge = 'before' | 'after'

/** Reorder `fromId` relative to `targetId` inside the visible id list. */
export function moveVisibleId(
  ids: readonly string[],
  fromId: string,
  targetId: string,
  edge: DropEdge
): string[] {
  if (fromId === targetId) return [...ids]
  const from = ids.indexOf(fromId)
  const target = ids.indexOf(targetId)
  if (from < 0 || target < 0) return [...ids]
  const next = ids.slice()
  next.splice(from, 1)
  let insert = next.indexOf(targetId)
  if (insert < 0) return [...ids]
  if (edge === 'after') insert += 1
  next.splice(insert, 0, fromId)
  return next
}

/** Move one step within the visible list (keyboard ArrowUp / ArrowDown). */
export function nudgeVisibleId(
  ids: readonly string[],
  id: string,
  delta: -1 | 1
): string[] {
  const index = ids.indexOf(id)
  if (index < 0) return [...ids]
  const target = index + delta
  if (target < 0 || target >= ids.length) return [...ids]
  const next = ids.slice()
  const [item] = next.splice(index, 1)
  if (item === undefined) return [...ids]
  next.splice(target, 0, item)
  return next
}

/**
 * Apply a (possibly filtered) visible order onto the full list.
 * Items not in `orderedIds` keep their relative slots; members of the subset
 * are rewritten in the given order as they are encountered.
 */
export function applySourceOrder<T extends { id: string }>(
  items: readonly T[],
  orderedIds: readonly string[]
): T[] {
  const byId = new Map(items.map(item => [item.id, item]))
  const queue = [...new Set(orderedIds.filter(id => byId.has(id)))]
  if (queue.length === 0) return [...items]
  const inSubset = new Set(queue)
  const next: T[] = []
  let cursor = 0
  for (const item of items) {
    if (!inSubset.has(item.id)) {
      next.push(item)
      continue
    }
    const id = queue[cursor++]
    const replacement = id === undefined ? undefined : byId.get(id)
    if (replacement) next.push(replacement)
  }
  return next
}

export function sameIdOrder(
  left: readonly { id: string }[],
  right: readonly { id: string }[]
): boolean {
  if (left.length !== right.length) return false
  for (let index = 0; index < left.length; index += 1) {
    if (left[index]?.id !== right[index]?.id) return false
  }
  return true
}
