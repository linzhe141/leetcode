import { MyHeap } from 'types/heap'

export function topKFrequent(nums: number[], k: number): number[] {
  const map = new Map<number, number>()
  for (let i = 0; i < nums.length; i++) {
    const item = nums[i]
    if (!map.get(item)) {
      map.set(item, 0)
    }
    const current = map.get(item)!
    map.set(item, current + 1)
  }
  const arr = Array.from(map)
  const pq = new MyHeap((a: [number, number], b: [number, number]) => {
    return a[1] - b[1]
  })
  const result: number[] = []
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i]
    pq.push(item)
    if (pq.size > k) {
      pq.pop()
    }
  }

  while (pq.size) {
    const top = pq.pop()!
    result.push(top[0])
  }

  return result
}