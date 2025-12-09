// OPEN-CLOSED PRINCIPLE (OCP)
// Open for extension, closed for modification

// ❌ BAD: Need to modify class for new shapes
class AreaCalculatorBad {
  calculate(shape) {
    if (shape.type === 'circle') {
      return Math.PI * shape.radius ** 2;
    } else if (shape.type === 'square') {
      return shape.side ** 2;
    }
  }
}

// ✅ GOOD: Extend without modifying
class Shape {
  area() {
    throw new Error('Must implement area()');
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  
  area() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }
  
  area() {
    return this.side ** 2;
  }
}

class AreaCalculator {
  calculate(shape) {
    return shape.area();
  }
}

// Usage
const calculator = new AreaCalculator();
console.log(calculator.calculate(new Circle(5))); // 78.54
console.log(calculator.calculate(new Square(4))); // 16
