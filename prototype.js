// PROTOTYPE PATTERN
// Clone objects instead of creating new ones

/**
 * @class Sheep
 * @description Use when object creation is expensive and you need to create similar objects.
 * Common for: cloning complex objects, avoiding expensive initialization, creating object copies.
 */
class Sheep {
  /**
   * @param {string} name - Sheep name
   * @param {string} category - Sheep category
   */
  constructor(name, category) {
    this.name = name;
    this.category = category;
  }
  
  /**
   * @returns {Sheep} Cloned sheep instance
   */
  clone() {
    return new Sheep(this.name, this.category);
  }
}

// Usage
const original = new Sheep('Dolly', 'Mountain Sheep');
const cloned = original.clone();
cloned.name = 'Molly';

console.log(original.name); // Dolly
console.log(cloned.name); // Molly
