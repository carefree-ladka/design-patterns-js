// VISITOR PATTERN
// Add operations to objects without modifying them

/**
 * @class Circle
 * @description Element that accepts visitors.
 */
class Circle {
  /**
   * @param {number} radius - Circle radius
   */
  constructor(radius) {
    this.radius = radius;
  }
  
  /**
   * @param {Object} visitor - Visitor to accept
   */
  accept(visitor) {
    visitor.visitCircle(this);
  }
}

/**
 * @class Square
 * @description Square element.
 */
class Square {
  /**
   * @param {number} side - Square side length
   */
  constructor(side) {
    this.side = side;
  }
  
  /**
   * @param {Object} visitor - Visitor to accept
   */
  accept(visitor) {
    visitor.visitSquare(this);
  }
}

/**
 * @class AreaCalculator
 * @description Use when you need to add operations to objects without changing their classes.
 * Common for: compilers (AST traversal), reporting, exporting data, validation across object structures.
 */
class AreaCalculator {
  /**
   * @param {Circle} circle - Circle to calculate area for
   */
  visitCircle(circle) {
    const area = Math.PI * circle.radius ** 2;
    console.log(`Circle area: ${area.toFixed(2)}`);
  }
  
  /**
   * @param {Square} square - Square to calculate area for
   */
  visitSquare(square) {
    const area = square.side ** 2;
    console.log(`Square area: ${area}`);
  }
}

// Usage
const shapes = [new Circle(5), new Square(4)];
const calculator = new AreaCalculator();

shapes.forEach(shape => shape.accept(calculator));
// Circle area: 78.54
// Square area: 16
