export class LRUCache {
  capacity: number
  cache: Map<number, number> = new Map()

  // 双向链表：head 是最旧，tail 是最新
  private nodes: Map<number, Node> = new Map()
  private head: Node | null = null
  private tail: Node | null = null

  constructor(capacity: number) {
    this.capacity = capacity
  }

  get(key: number): number {
    const target = this.cache.get(key)
    if (target != undefined) {
    this.record(key)
      return target
    }
    return -1
  }

  put(key: number, value: number): void {
    this.cache.set(key, value)
    const old = this.record(key)
    if (this.cache.size > this.capacity) {
      this.cache.delete(old)
    }
  }

  record(key: number) {
    // 1. 如果 key 已在链表中，先摘掉旧节点
    let node = this.nodes.get(key)
    if (node) {
      this.removeNode(node)
    } else {
      node = { key, prev: null, next: null }
      this.nodes.set(key, node)
    }

    // 2. 放到尾部（最新）
    this.appendNode(node)

    // 3. 只有超容量时才淘汰 head，并返回被淘汰的 key
    if (this.cache.size > this.capacity && this.head) {
      const oldKey = this.head.key
      this.removeNode(this.head)
      this.nodes.delete(oldKey)
      return oldKey
    }

    return -1
  }

  private removeNode(node: Node) {
    if (node.prev) node.prev.next = node.next
    else this.head = node.next

    if (node.next) node.next.prev = node.prev
    else this.tail = node.prev

    node.prev = node.next = null
  }

  private appendNode(node: Node) {
    node.prev = this.tail
    node.next = null
    if (this.tail) this.tail.next = node
    else this.head = node
    this.tail = node
  }
}

type Node = {
  key: number
  prev: Node | null
  next: Node | null
}