export class DoublyLinkedList<T> {
  prepend(value: T): void {}

  append(value: T): void {}

  insertAt(value: T, index: number): void {}

  remove(value: T): T | undefined {}

  removeAt(index: number): T | undefined {}

  get(index: number): T | undefined {}
}

export class Node<T> {}
