// COMPOSITE PATTERN
// Treat individual objects and compositions uniformly

/**
 * @class Component
 * @description Base component interface.
 */
class Component {
  constructor(name) {
    this.name = name;
  }
  
  getSize() {}
}

/**
 * @class File
 * @description Leaf component.
 */
class File extends Component {
  /**
   * @param {string} name - File name
   * @param {number} size - File size
   */
  constructor(name, size) {
    super(name);
    this.size = size;
  }
  
  /**
   * @returns {number} File size
   */
  getSize() {
    return this.size;
  }
}

/**
 * @class Folder
 * @description Use when you need to represent part-whole hierarchies and treat them uniformly.
 * Common for: file systems, UI component trees, organization structures, menu systems.
 */
class Folder extends Component {
  /**
   * @param {string} name - Folder name
   */
  constructor(name) {
    super(name);
    this.children = [];
  }
  
  /**
   * @param {Component} component - Component to add
   */
  add(component) {
    this.children.push(component);
  }
  
  /**
   * @returns {number} Total size of all children
   */
  getSize() {
    return this.children.reduce((total, child) => total + child.getSize(), 0);
  }
}

// Usage
const root = new Folder('root');
const file1 = new File('file1.txt', 100);
const file2 = new File('file2.txt', 200);
const subFolder = new Folder('subfolder');
const file3 = new File('file3.txt', 50);

subFolder.add(file3);
root.add(file1);
root.add(file2);
root.add(subFolder);

console.log(root.getSize()); // 350
