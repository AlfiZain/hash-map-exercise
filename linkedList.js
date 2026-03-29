export class LinkedList {
  constructor() {
    this._head = null;
  }

  set(key, value) {
    const newNode = new Node(key, value);

    if (this._head === null) {
      this._head = newNode;
      return;
    }

    if (this._head.key === key) {
      this._head.value = value;
      return;
    }

    let current = this._head;

    while (current !== null) {
      if (current.key === key) {
        current.value = value;
        return;
      }

      if (current.nextNode === null) {
        break;
      }

      current = current.nextNode;
    }

    current.nextNode = newNode;
  }

  get(key) {
    let current = this._head;

    while (current !== null) {
      if (current.key === key) return current.value;

      current = current.nextNode;
    }

    return null;
  }

  has(key) {
    let current = this._head;

    while (current !== null) {
      if (current.key === key) return true;

      current = current.nextNode;
    }

    return false;
  }

  remove(key) {
    if (this._head === null) return false;

    if (this._head.key === key) {
      this._head = this._head.nextNode;
      return true;
    }

    let current = this._head;

    while (current.nextNode !== null) {
      if (current.nextNode.key === key) {
        if (current.nextNode.nextNode !== null) {
          current.nextNode = current.nextNode.nextNode;
          return true;
        }

        current.nextNode = null;
        return true;
      }

      current = current.nextNode;
    }

    return false;
  }

  length() {
    if (this._head === null) return 0;

    let current = this._head;
    let i = 0;

    while (current !== null) {
      current = current.nextNode;
      i++;
    }

    return i;
  }

  keys() {
    let current = this._head;
    let keyArr = [];

    while (current !== null) {
      keyArr = [...keyArr, current.key];
      current = current.nextNode;
    }

    return keyArr;
  }

  values() {
    let current = this._head;
    let valueArr = [];

    while (current !== null) {
      valueArr = [...valueArr, current.value];
      current = current.nextNode;
    }

    return valueArr;
  }

  entries() {
    let current = this._head;
    let entryArr = [];

    while (current !== null) {
      entryArr = [...entryArr, [current.key, current.value]];
      current = current.nextNode;
    }

    return entryArr;
  }
}

class Node {
  constructor(key, value = null) {
    this.key = key;
    this.value = value;
    this.nextNode = null;
  }
}
