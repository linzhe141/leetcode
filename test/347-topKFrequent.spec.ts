import { describe, expect, test } from 'vitest'

import { topKFrequent } from 'leetcode/347-topKFrequent'

describe('leetcode/347-topKFrequent', () => {
  test('returns the two most frequent elements', () => {
    expect(
      [...topKFrequent([1, 1, 1, 2, 2, 3], 2)].sort((a, b) => a - b),
    ).toEqual([1, 2])
  })

  test('returns all elements when k equals the distinct count', () => {
    expect([...topKFrequent([1, 2, 3], 3)].sort((a, b) => a - b)).toEqual([
      1, 2, 3,
    ])
  })

  test('handles negative numbers and duplicates', () => {
    expect(
      [...topKFrequent([-1, -1, -1, -2, -2, -3], 2)].sort((a, b) => a - b),
    ).toEqual([-1, -2].sort((a, b) => a - b))
  })

  test('handles a single element', () => {
    expect(topKFrequent([4, 4, 4], 1)).toEqual([4])
  })
})
