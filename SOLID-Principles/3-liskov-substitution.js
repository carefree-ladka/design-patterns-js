// LISKOV SUBSTITUTION PRINCIPLE (LSP)
// Subtypes must be substitutable for their base types

// ❌ BAD: Violates LSP
class BirdBad {
  fly() {
    console.log('Flying...');
  }
}

class PenguinBad extends BirdBad {
  fly() {
    throw new Error('Penguins cannot fly!');
  }
}

// ✅ GOOD: Proper abstraction
class Bird {
  move() {
    console.log('Moving...');
  }
}

class FlyingBird extends Bird {
  fly() {
    console.log('Flying...');
  }
  
  move() {
    this.fly();
  }
}

class Penguin extends Bird {
  swim() {
    console.log('Swimming...');
  }
  
  move() {
    this.swim();
  }
}

// Usage
function makeBirdMove(bird) {
  bird.move();
}

makeBirdMove(new FlyingBird()); // Flying...
makeBirdMove(new Penguin()); // Swimming...
