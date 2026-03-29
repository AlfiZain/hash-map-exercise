import { LinkedList } from './linkedList';

export class HashMap {
  constructor() {
    this.buckets = new Array(16);
    this.loadFactor = 0.75;
    this.capacity = 16;
  }

  hash(key) {
    if (typeof key !== 'string') throw new TypeError('Key must be a string');

    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }

    return hashCode % this.capacity;
  }

  set(key, value) {
    const index = this.hash(key);

    if (!this.buckets[index]) {
      this.buckets[index] = new LinkedList();
    }

    this.buckets[index].set(key, value);
  }

  get(key) {
    const index = this.hash(key);

    if (!this.buckets[index]) return null;

    return this.buckets[index].get(key);
  }

  has(key) {
    const index = this.hash(key);

    if (!this.buckets[index]) return false;

    return this.buckets[index].has(key);
  }

  remove(key) {
    const index = this.hash(key);

    if (!this.buckets[index]) return false;

    return this.buckets[index].remove(key);
  }

  length() {
    return this.buckets.reduce((prev, curr) => prev + curr.length(), 0);
  }

  clear() {
    return (this.buckets = new Array(16));
  }

  keys() {
    return this.buckets.flatMap((bucket) => bucket.keys());
  }

  values() {
    return this.buckets.flatMap((bucket) => bucket.values());
  }

  entries() {
    return this.buckets.flatMap((bucket) => bucket.entries());
  }

  isOverload() {}
}
