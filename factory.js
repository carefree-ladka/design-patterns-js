// FACTORY PATTERN
// Creates objects without specifying exact class

/**
 * @class Car
 * @description Product class created by factory.
 */
class Car {
  constructor(model) {
    this.type = 'Car';
    this.model = model;
  }
}

/**
 * @class Bike
 * @description Product class created by factory.
 */
class Bike {
  constructor(model) {
    this.type = 'Bike';
    this.model = model;
  }
}

/**
 * @class VehicleFactory
 * @description Use when object creation logic is complex or when you don't know exact types at compile time.
 * Common for: creating UI components, database connections, different file parsers.
 */
class VehicleFactory {
  /**
   * @param {string} type - Vehicle type ('car' or 'bike')
   * @param {string} model - Vehicle model
   * @returns {Car|Bike} Vehicle instance
   */
  static createVehicle(type, model) {
    switch(type) {
      case 'car': return new Car(model);
      case 'bike': return new Bike(model);
      default: throw new Error('Unknown vehicle type');
    }
  }
}

// Usage
const myCar = VehicleFactory.createVehicle('car', 'Tesla');
const myBike = VehicleFactory.createVehicle('bike', 'Harley');
console.log(myCar.type); // Car
