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

    while (currentNode.value !== value) {}
  }
}

const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.prepend(9);

console.log(list.pop());

console.log(list);
