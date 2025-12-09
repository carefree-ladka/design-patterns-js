// DEPENDENCY INVERSION PRINCIPLE (DIP)
// Depend on abstractions, not concretions

// ❌ BAD: High-level module depends on low-level module
class MySQLDatabaseBad {
  save(data) {
    console.log('Saving to MySQL:', data);
  }
}

class UserServiceBad {
  constructor() {
    this.database = new MySQLDatabaseBad();
  }
  
  saveUser(user) {
    this.database.save(user);
  }
}

// ✅ GOOD: Depend on abstraction
class Database {
  save(data) {
    throw new Error('Must implement save()');
  }
}

class MySQLDatabase extends Database {
  save(data) {
    console.log('Saving to MySQL:', data);
  }
}

class MongoDatabase extends Database {
  save(data) {
    console.log('Saving to MongoDB:', data);
  }
}

class UserService {
  constructor(database) {
    this.database = database;
  }
  
  saveUser(user) {
    this.database.save(user);
  }
}

// Usage
const mysqlDb = new MySQLDatabase();
const mongoDb = new MongoDatabase();

const userService1 = new UserService(mysqlDb);
userService1.saveUser({ name: 'John' }); // Saving to MySQL

const userService2 = new UserService(mongoDb);
userService2.saveUser({ name: 'Jane' }); // Saving to MongoDB
