// SINGLETON PATTERN
// Ensures only one instance exists

/**
 * @class Database
 * @description Use when you need exactly one instance shared across the application.
 * Common for: database connections, loggers, configuration managers, caches.
 */
class Database {
  constructor() {
    if (Database.instance) {
      return Database.instance;
    }
    this.connection = 'Connected';
    Database.instance = this;
  }

  /**
   * @param {string} sql - SQL query string
   * @returns {string} Query result
   */
  query(sql) {
    return `Executing: ${sql}`;
  }
}

// Usage
const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true
