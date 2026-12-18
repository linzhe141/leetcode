import { describe, expect, test } from 'vitest'

import { LRUCache } from 'leetcode/146-LRUCache'

describe('leetcode/146-LRUCache', () => {
  test('returns -1 for missing keys and updates recently used keys', () => {
    const cache = new LRUCache(2)

    expect(cache.get(1)).toBe(-1)
    cache.put(1, 1)
    cache.put(2, 2)
    expect(cache.get(1)).toBe(1)

    cache.put(3, 3)
    expect(cache.get(2)).toBe(-1)
    expect(cache.get(3)).toBe(3)
  })

  test('updating a key does not evict another key', () => {
    const cache = new LRUCache(2)

    cache.put(1, 1)
    cache.put(2, 2)
    cache.put(1, 10)
    cache.put(3, 3)

    expect(cache.get(1)).toBe(10)
    expect(cache.get(2)).toBe(-1)
    expect(cache.get(3)).toBe(3)
  })

  test('supports zero values and capacity 1', () => {
    const cache = new LRUCache(1)

    cache.put(1, 0)
    expect(cache.get(1)).toBe(0)

    cache.put(2, 2)
    expect(cache.get(1)).toBe(-1)
    expect(cache.get(2)).toBe(2)
  })
})
