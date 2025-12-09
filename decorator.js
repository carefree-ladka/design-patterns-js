// DECORATOR PATTERN
// Add behavior to objects dynamically

/**
 * @class Coffee
 * @description Base component.
 */
class Coffee {
  /**
   * @returns {number} Base cost
   */
  cost() {
    return 5;
  }
  /**
   * @returns {string} Description
   */
  description() {
    return 'Coffee';
  }
}

/**
 * @class MilkDecorator
 * @description Use when you need to add responsibilities to objects dynamically without affecting others.
 * Common for: adding features to objects, extending functionality, UI component enhancement.
 */
class MilkDecorator {
  /**
   * @param {Coffee} coffee - Coffee to decorate
   */
  constructor(coffee) {
    this.coffee = coffee;
  }
  /**
   * @returns {number} Cost with milk
   */
  cost() {
    return this.coffee.cost() + 2;
  }
  /**
   * @returns {string} Description with milk
   */
  description() {
    return this.coffee.description() + ', Milk';
  }
}

/**
 * @class SugarDecorator
 * @description Adds sugar to coffee.
 */
class SugarDecorator {
  /**
   * @param {Coffee} coffee - Coffee to decorate
   */
  constructor(coffee) {
    this.coffee = coffee;
  }
  /**
   * @returns {number} Cost with sugar
   */
  cost() {
    return this.coffee.cost() + 1;
  }
  /**
   * @returns {string} Description with sugar
   */
  description() {
    return this.coffee.description() + ', Sugar';
  }
}

// Usage
let myCoffee = new Coffee();
myCoffee = new MilkDecorator(myCoffee);
myCoffee = new SugarDecorator(myCoffee);
console.log(myCoffee.description()); // Coffee, Milk, Sugar
console.log(myCoffee.cost()); // 8
