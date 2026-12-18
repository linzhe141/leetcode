import { MyHeap } from 'types/heap'

export function findKthLargest(nums: number[], k: number): number {
  const heap = new MyHeap((a: number, b: number) => {
    if (a > b) return 1
    else if (a === b) return 0
    else return -1
  })

  for (let i = 0; i < nums.length; i++) {
    heap.push(nums[i])
    if (heap.size > k) {
      heap.pop()
    }
  }

  return heap.peek()!
}
