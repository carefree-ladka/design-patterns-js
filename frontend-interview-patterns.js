// ============================================
// 1. SINGLETON PATTERN
// ============================================
// Ensures only one instance exists

class Database {
  constructor() {
    if (Database.instance) {
      return Database.instance;
    }
    this.connection = 'Connected';
    Database.instance = this;
  }

  query(sql) {
    return `Executing: ${sql}`;
  }
}

// Usage
const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true


// ============================================
// 2. OBSERVER PATTERN (EventEmitter)
// ============================================
// One-to-many dependency where observers get notified

class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, callback) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(callback);
  }

  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(cb => cb(data));
    }
  }

  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(cb => cb !== callback);
    }
  }
}

// Usage
const emitter = new EventEmitter();
const handler = (data) => console.log('Received:', data);
emitter.on('message', handler);
emitter.emit('message', 'Hello!'); // Received: Hello!


// ============================================
// 3. PUB-SUB PATTERN
// ============================================
// Decoupled communication via message broker

class PubSub {
  constructor() {
    this.subscribers = {};
  }

  subscribe(topic, callback) {
    if (!this.subscribers[topic]) this.subscribers[topic] = [];
    this.subscribers[topic].push(callback);
    return () => this.unsubscribe(topic, callback);
  }

  publish(topic, data) {
    if (this.subscribers[topic]) {
      this.subscribers[topic].forEach(cb => cb(data));
    }
  }

  unsubscribe(topic, callback) {
    if (this.subscribers[topic]) {
      this.subscribers[topic] = this.subscribers[topic].filter(cb => cb !== callback);
    }
  }
}

// Usage
const pubsub = new PubSub();
const unsubscribe = pubsub.subscribe('news', (data) => console.log('News:', data));
pubsub.publish('news', 'Breaking news!'); // News: Breaking news!
unsubscribe();


// ============================================
// 4. MODULE PATTERN
// ============================================
// Encapsulation with private/public members

const CounterModule = (() => {
  let count = 0; // private

  return {
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    },
    getCount() {
      return count;
    }
  };
})();

// Usage
console.log(CounterModule.increment()); // 1
console.log(CounterModule.getCount()); // 1
// console.log(count); // Error: count is not accessible


// ============================================
// 5. FACTORY PATTERN
// ============================================
// Creates objects without specifying exact class

class Car {
  constructor(model) {
    this.type = 'Car';
    this.model = model;
  }
}

class Bike {
  constructor(model) {
    this.type = 'Bike';
    this.model = model;
  }
}

class VehicleFactory {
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


// ============================================
// 6. STRATEGY PATTERN
// ============================================
// Select algorithm at runtime

class PaymentStrategy {
  pay(amount) {}
}

class CreditCard extends PaymentStrategy {
  pay(amount) {
    return `Paid ${amount} via Credit Card`;
  }
}

class PayPal extends PaymentStrategy {
  pay(amount) {
    return `Paid ${amount} via PayPal`;
  }
}

class Crypto extends PaymentStrategy {
  pay(amount) {
    return `Paid ${amount} via Crypto`;
  }
}

class ShoppingCart {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  checkout(amount) {
    return this.strategy.pay(amount);
  }
}

// Usage
const cart = new ShoppingCart(new CreditCard());
console.log(cart.checkout(100)); // Paid 100 via Credit Card
cart.setStrategy(new PayPal());
console.log(cart.checkout(200)); // Paid 200 via PayPal
