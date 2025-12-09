// STRATEGY PATTERN
// Select algorithm at runtime

/**
 * @class PaymentStrategy
 * @description Base strategy interface.
 */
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

/**
 * @class ShoppingCart
 * @description Use when you need to switch between different algorithms or behaviors at runtime.
 * Common for: payment methods, sorting algorithms, validation rules, compression algorithms.
 */
class ShoppingCart {
  constructor(strategy) {
    this.strategy = strategy;
  }

  /**
   * @param {PaymentStrategy} strategy - New payment strategy
   */
  setStrategy(strategy) {
    this.strategy = strategy;
  }

  /**
   * @param {number} amount - Payment amount
   * @returns {string} Payment result
   */
  checkout(amount) {
    return this.strategy.pay(amount);
  }
}

// Usage
const cart = new ShoppingCart(new CreditCard());
console.log(cart.checkout(100)); // Paid 100 via Credit Card
cart.setStrategy(new PayPal());
console.log(cart.checkout(200)); // Paid 200 via PayPal
