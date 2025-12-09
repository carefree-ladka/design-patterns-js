// PUB-SUB PATTERN
// Decoupled communication via message broker

/**
 * @class PubSub
 * @description Use when components need to communicate without knowing about each other.
 * Common for: microservices, event-driven architecture, message queues, decoupled modules.
 */
class PubSub {
  constructor() {
    this.subscribers = {};
  }

  /**
   * @param {string} topic - Topic name
   * @param {Function} callback - Subscriber callback
   * @returns {Function} Unsubscribe function
   */
  subscribe(topic, callback) {
    if (!this.subscribers[topic]) this.subscribers[topic] = [];
    this.subscribers[topic].push(callback);
    return () => this.unsubscribe(topic, callback);
  }

  /**
   * @param {string} topic - Topic name
   * @param {*} data - Data to publish
   */
  publish(topic, data) {
    if (this.subscribers[topic]) {
      this.subscribers[topic].forEach(cb => cb(data));
    }
  }

  /**
   * @param {string} topic - Topic name
   * @param {Function} callback - Callback to remove
   */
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
