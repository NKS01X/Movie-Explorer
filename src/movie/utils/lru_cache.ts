// 1. Added K to the Node type
type Node<K, V> = {
  key: K;
  value: V;
  prev: Node<K, V> | null;
  next: Node<K, V> | null;
};

export class LRUCache<K, V> {
  private N: number;
  private cache: Map<K, Node<K, V>>;
  private head: Node<K, V> | null;
  private tail: Node<K, V> | null;

  constructor(capacity: number) {
    this.N = capacity;
    this.cache = new Map<K, Node<K, V>>();
    this.head = null;
    this.tail = null;
  }

  has(key: K): boolean {
    return this.cache.has(key);
  }

  get(key: K): V | undefined {
    if (!this.cache.has(key)) {
      return undefined; // undefined is safer in TS than 'null as any'
    }
    const node = this.cache.get(key)!;
    this.moveToHead(node);
    return node.value;
  }

  moveToHead(node: Node<K, V>) {
    if (node === this.head) return; // already at head

    // Remove node from its current position
    if (node.prev) node.prev.next = node.next;
    if (node.next) node.next.prev = node.prev;
    if (node === this.tail) this.tail = node.prev; // update tail if needed

    // Insert node at head
    node.prev = null;
    node.next = this.head;
    if (this.head) this.head.prev = node;
    this.head = node;

    if (!this.tail) this.tail = node; // first node becomes tail if the tail is null
  }

  put(key: K, value: V): void {
    if (this.cache.has(key)) {
      const node = this.cache.get(key)!;
      node.value = value; // update value
      this.moveToHead(node);
      return;
    }
    
    // 2. Pass the key into the new Node
    const newNode: Node<K, V> = { key, value, prev: null, next: null };
    this.cache.set(key, newNode);
    this.moveToHead(newNode);

    if (this.cache.size > this.N) {
      // Evict least recently used item
      if (this.tail) {
        // 3. Delete from the Map using the Node's key!
        this.cache.delete(this.tail.key); 
        
        if (this.tail.prev) {
          this.tail.prev.next = null;
        }
        this.tail = this.tail.prev; // update tail
      }
    }
  }

  size(): number {
    return this.cache.size;
  }
}