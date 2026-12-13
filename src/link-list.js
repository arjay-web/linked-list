import { Node } from "./node.js";
export class LinkedList {
  constructor() {
    this.headNode = null;
    this.tailNode = null;
  }

  append(value) {
    const newNode = new Node(value);
    if (this.headNode === null) {
      this.headNode = newNode;
      this.tailNode = newNode;
    } else {
      this.tailNode.nextNode = newNode;
      this.tailNode = newNode;
    }
  }

  prepend(value) {
    const newNode = new Node(value);
    if (this.headNode === null) {
      this.headNode = newNode;
      this.tailNode = newNode;
    } else {
      newNode.nextNode = this.headNode;
      this.headNode = newNode;
    }
  }

  size() {
    let currentNode = this.headNode;
    let nodeCount = 0;
    while (currentNode !== null) {
      currentNode = currentNode.nextNode;
      nodeCount++;
    }
    return nodeCount;
  }

  head() {
    if (this.headNode === null) {
      return undefined;
    } else {
      return this.headNode;
    }
  }

  tail() {
    if (this.tailNode === null) {
      return undefined;
    } else {
      return this.tailNode;
    }
  }

  at(index) {
    let currentNode = this.headNode;

    for (let i = 0; i <= index; i++) {
      if (i === index) {
        return currentNode;
      } else if (currentNode === null) {
        return undefined;
      } else {
        currentNode = currentNode.nextNode;
      }
    }
  }

  pop() {
    if (this.headNode === null) return;
    const removedValue = this.headNode.value;
    this.headNode = this.headNode.nextNode;
    if (this.headNode === null) {
      this.tailNode = null;
    }
    return removedValue;
  }

  contains(value) {
    let currentNode = this.headNode;

    while (currentNode !== null) {
      if (currentNode.value === value) {
        return true;
      }
      currentNode = currentNode.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let currentNode = this.headNode;
    let index = 0;
    while (currentNode !== null) {
      if (currentNode.value === value) {
        return index;
      }
      index++;
      currentNode = currentNode.nextNode;
    }
    return -1;
  }

  toString() {
    let currentNode = this.headNode;
    let string = "";
    if (currentNode === null) return string;

    while (currentNode !== null) {
      string += `( ${currentNode.value} ) -> `;
      currentNode = currentNode.nextNode;
    }
    return string + "null";
  }

  insertAt(index, ...values) {
    if (!Number.isInteger(index) || index < 0 || index > this.size())
      throw new RangeError("Index out of bounds");

    let firstNewNode = null;
    let lastNewNode = null;
    for (const value of values) {
      const newNode = new Node(value);
      if (firstNewNode === null) {
        firstNewNode = newNode;
        lastNewNode = newNode;
      } else {
        lastNewNode.nextNode = newNode;
        lastNewNode = newNode;
      }
    }
    if (index === 0) {
      lastNewNode.nextNode = this.headNode;
      this.headNode = firstNewNode;

      if (this.tailNode === null) {
        this.tailNode = lastNewNode;
      }
      return;
    }

    let currentNode = this.head;
    for (let i = 0; i < index - 1; i++) {
      currentNode = currentNode.nextNode;
    }
    lastNewNode.nextNode = currentNode.nextNode;
    currentNode.nextNode = firstNewNode;

    if (lastNewNode.nextNode === null) {
      this.tailNode = lastNewNode;
    }
  }

  removeAt(index) {
    if (!Number.isInteger(index) || 0 > index || index >= this.size()) {
      throw new RangeError("Index is out of bounds");
    }
    let currentNode = this.headNode;

    for (let i = 0; i < index - 1; i++) {
      currentNode = currentNode.nextNode;
    }

    if (index === 0) {
      this.headNode = this.headNode.nextNode;
      if (this.headNode === null) {
        this.tailNode = null;
      }
      return;
    }

    currentNode.nextNode = currentNode.nextNode.nextNode;
    if (currentNode.nextNode === null) {
      this.tailNode = currentNode;
    }
  }
}

const list = new LinkedList();

list.append("dog");

console.log(list);
