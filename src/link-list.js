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
    let currentNode = this.head;
    for (let i = 0; i <= index; i++) {}
  }
}

const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.prepend(9);
console.log(list.tail());

console.log(list);
