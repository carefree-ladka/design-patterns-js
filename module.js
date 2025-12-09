// MODULE PATTERN
// Encapsulation with private/public members

/**
 * @description Use when you need to encapsulate private data and expose only public API.
 * Common for: creating libraries, hiding implementation details, namespace management.
 */
const CounterModule = (() => {
  let count = 0; // private

  return {
    /**
     * @returns {number} Incremented count
     */
    increment() {
      return ++count;
    },
    /**
     * @returns {number} Decremented count
     */
    decrement() {
      return --count;
    },
    /**
     * @returns {number} Current count
     */
    getCount() {
      return count;
    }
  };
})();

// Usage
console.log(CounterModule.increment()); // 1
console.log(CounterModule.getCount()); // 1
// console.log(count); // Error: count is not accessible
