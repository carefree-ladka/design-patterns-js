// ITERATOR PATTERN
// Access elements sequentially without exposing structure

/**
 * @class Iterator
 * @description Use when you need to traverse a collection without exposing its internal structure.
 * Common for: custom collections, tree traversal, pagination, streaming data.
 */
class Iterator {
  /**
   * @param {Array} items - Items to iterate over
   */
  constructor(items) {
    this.index = 0;
    this.items = items;
  }
  
  /**
   * @returns {boolean} True if more items exist
   */
  hasNext() {
    return this.index < this.items.length;
  }
  
  /**
   * @returns {*} Next item
   */
  next() {
    return this.items[this.index++];
  }
}

/**
 * @class Collection
 * @description Collection that can be iterated.
 */
class Collection {
  constructor() {
    this.items = [];
  }
  
  /**
   * @param {*} item - Item to add
   */
  add(item) {
    this.items.push(item);
  }
  
  /**
   * @returns {Iterator} Iterator for this collection
   */
  createIterator() {
    return new Iterator(this.items);
  }
}

// Usage
const collection = new Collection();
collection.add('Item 1');
collection.add('Item 2');
collection.add('Item 3');

const iterator = collection.createIterator();
while (iterator.hasNext()) {
  console.log(iterator.next());
}
// Item 1
// Item 2
// Item 3
