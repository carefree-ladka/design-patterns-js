// BUILDER PATTERN
// Construct complex objects step by step

/**
 * @class Car
 * @description Product class being built.
 */
class Car {
  constructor() {
    this.make = '';
    this.model = '';
    this.color = '';
    this.engine = '';
  }
}

/**
 * @class CarBuilder
 * @description Use when object construction is complex with many optional parameters.
 * Common for: creating complex objects, fluent APIs, immutable objects, test data builders.
 */
class CarBuilder {
  constructor() {
    this.car = new Car();
  }
  
  /**
   * @param {string} make - Car manufacturer
   * @returns {CarBuilder} Builder instance for chaining
   */
  setMake(make) {
    this.car.make = make;
    return this;
  }
  
  /**
   * @param {string} model - Car model
   * @returns {CarBuilder} Builder instance for chaining
   */
  setModel(model) {
    this.car.model = model;
    return this;
  }
  
  /**
   * @param {string} color - Car color
   * @returns {CarBuilder} Builder instance for chaining
   */
  setColor(color) {
    this.car.color = color;
    return this;
  }
  
  /**
   * @param {string} engine - Engine type
   * @returns {CarBuilder} Builder instance for chaining
   */
  setEngine(engine) {
    this.car.engine = engine;
    return this;
  }
  
  /**
   * @returns {Car} The constructed car object
   */
  build() {
    return this.car;
  }
}

// Usage
const car = new CarBuilder()
  .setMake('Tesla')
  .setModel('Model 3')
  .setColor('Red')
  .setEngine('Electric')
  .build();

console.log(car); // { make: 'Tesla', model: 'Model 3', color: 'Red', engine: 'Electric' }
