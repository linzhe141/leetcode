export class MyHeap<T> {
  private data: T[] = []
  constructor(private compare: (a: T, b: T) => number) {}

  get size(): number {
    return this.data.length
  }

  peek(): T | undefined {
    return this.data[0]
  }

  push(val: T): void {
    this.data.push(val)
    this.siftUp(this.data.length - 1)
  }

  pop(): T | undefined {
    if (this.size === 0) return undefined
    const top = this.data[0]
    const last = this.data.pop()!
    if (this.size > 0) {
      this.data[0] = last
      this.siftDown(0)
    }
    return top
  }

  private siftUp(i: number): void {
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.compare(this.data[i], this.data[p]) >= 0) break
      ;[this.data[i], this.data[p]] = [this.data[p], this.data[i]]
      i = p
    }
  }

  private siftDown(i: number): void {
    const n = this.data.length
    while (true) {
      let min = i
      const l = (i << 1) + 1
      const r = l + 1
      if (l < n && this.compare(this.data[l], this.data[min]) < 0) min = l
      if (r < n && this.compare(this.data[r], this.data[min]) < 0) min = r
      if (min === i) break
      ;[this.data[i], this.data[min]] = [this.data[min], this.data[i]]
      i = min
    }
  }
}
