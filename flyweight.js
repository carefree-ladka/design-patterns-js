// FLYWEIGHT PATTERN
// Share common state to support large numbers of objects

/**
 * @class TreeType
 * @description Use when you need to support large numbers of similar objects efficiently.
 * Common for: game objects, text editors (character formatting), caching, particle systems.
 */
class TreeType {
  /**
   * @param {string} name - Tree name
   * @param {string} color - Tree color
   * @param {string} texture - Tree texture
   */
  constructor(name, color, texture) {
    this.name = name;
    this.color = color;
    this.texture = texture;
  }
  
  /**
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   */
  draw(x, y) {
    console.log(`Drawing ${this.name} tree at (${x}, ${y})`);
  }
}

/**
 * @class TreeFactory
 * @description Factory for managing shared tree types.
 */
class TreeFactory {
  constructor() {
    this.treeTypes = {};
  }
  
  /**
   * @param {string} name - Tree name
   * @param {string} color - Tree color
   * @param {string} texture - Tree texture
   * @returns {TreeType} Shared tree type
   */
  getTreeType(name, color, texture) {
    const key = `${name}_${color}_${texture}`;
    if (!this.treeTypes[key]) {
      this.treeTypes[key] = new TreeType(name, color, texture);
    }
    return this.treeTypes[key];
  }
}

/**
 * @class Tree
 * @description Individual tree with position.
 */
class Tree {
  /**
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   * @param {TreeType} type - Tree type
   */
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
  }
  
  draw() {
    this.type.draw(this.x, this.y);
  }
}

// Usage
const factory = new TreeFactory();
const trees = [];

trees.push(new Tree(1, 2, factory.getTreeType('Oak', 'Green', 'Rough')));
trees.push(new Tree(3, 4, factory.getTreeType('Oak', 'Green', 'Rough')));
trees.push(new Tree(5, 6, factory.getTreeType('Pine', 'Dark Green', 'Smooth')));

trees.forEach(tree => tree.draw());
// Drawing Oak tree at (1, 2)
// Drawing Oak tree at (3, 4)
// Drawing Pine tree at (5, 6)
