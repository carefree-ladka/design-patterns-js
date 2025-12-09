// OBSERVER PATTERN (EventEmitter)
// One-to-many dependency where observers get notified

/**
 * @class EventEmitter
 * @description Use when multiple objects need to react to state changes in another object.
 * Common for: event systems, UI updates, real-time notifications, data binding.
 */
class EventEmitter {
  constructor() {
    this.events = {};
  }

  /**
   * @param {string} event - Event name
   * @param {Function} callback - Handler function
   */
  on(event, callback) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(callback);
  }

  /**
   * @param {string} event - Event name
   * @param {*} data - Data to pass to handlers
   */
  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach((cb) => cb(data));
    }
  }

  /**
   * @param {string} event - Event name
   * @param {Function} callback - Handler function that runs once
   */
  once(event, callback) {
    const wrapper = (data) => {
      callback(data);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
  }

  /**
   * @param {string} event - Event name
   * @param {Function} callback - Handler to remove
   */
  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((cb) => cb !== callback);
    }
  }
}

// Usage
const emitter = new EventEmitter();
const handler = (data) => console.log("Received:", data);
emitter.on("message", handler);
emitter.emit("message", "Hello!"); // Received: Hello!
