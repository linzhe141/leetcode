import { describe, expect, test } from 'vitest'

import { findKthLargest } from 'leetcode/215-findKthLargest'

describe('leetcode/215-findKthLargest', () => {
  test('finds the kth largest number', () => {
    expect(findKthLargest([3, 2, 1, 5, 6, 4], 2)).toBe(5)
  })

  test('handles duplicate values', () => {
    expect(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)).toBe(4)
  })

  test('handles negative numbers', () => {
    expect(findKthLargest([-1, -5, -3, -2, -4], 3)).toBe(-3)
  })

  test('handles a single element', () => {
    expect(findKthLargest([7], 1)).toBe(7)
  })
})
