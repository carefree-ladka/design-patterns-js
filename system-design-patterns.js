// ============================================
// 1. PUB-SUB PATTERN
// ============================================
// Message broker for decoupled communication

class MessageBroker {
  constructor() {
    this.topics = {};
  }

  subscribe(topic, subscriber) {
    if (!this.topics[topic]) this.topics[topic] = [];
    this.topics[topic].push(subscriber);
  }

  publish(topic, message) {
    if (this.topics[topic]) {
      this.topics[topic].forEach((subscriber) => subscriber.receive(message));
    }
  }
}

class Subscriber {
  constructor(name) {
    this.name = name;
  }

  receive(message) {
    console.log(`${this.name} received: ${message}`);
  }
}

// Usage
const broker = new MessageBroker();
const sub1 = new Subscriber("Service A");
const sub2 = new Subscriber("Service B");
broker.subscribe("orders", sub1);
broker.subscribe("orders", sub2);
broker.publish("orders", "New order #123");

// ============================================
// 2. OBSERVER PATTERN
// ============================================
// Subject notifies observers of state changes

class Subject {
  constructor() {
    this.observers = [];
    this.state = null;
  }

  attach(observer) {
    this.observers.push(observer);
  }

  detach(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  notify() {
    this.observers.forEach((observer) => observer.update(this.state));
  }

  setState(state) {
    this.state = state;
    this.notify();
  }
}

class Observer {
  constructor(name) {
    this.name = name;
  }

  update(state) {
    console.log(`${this.name} notified. New state: ${state}`);
  }
}

// Usage
const subject = new Subject();
const obs1 = new Observer("Dashboard");
const obs2 = new Observer("Logger");
subject.attach(obs1);
subject.attach(obs2);
subject.setState("Active"); // Both observers notified

// ============================================
// 3. MEDIATOR PATTERN
// ============================================
// Centralizes complex communications

class ChatMediator {
  constructor() {
    this.users = [];
  }

  addUser(user) {
    this.users.push(user);
    user.setMediator(this);
  }

  sendMessage(message, from, to) {
    if (to) {
      to.receive(message, from);
    } else {
      this.users.forEach((user) => {
        if (user !== from) user.receive(message, from);
      });
    }
  }
}

class User {
  constructor(name) {
    this.name = name;
    this.mediator = null;
  }

  setMediator(mediator) {
    this.mediator = mediator;
  }

  send(message, to) {
    this.mediator.sendMessage(message, this, to);
  }

  receive(message, from) {
    console.log(`${this.name} received from ${from.name}: ${message}`);
  }
}

// Usage
const mediator = new ChatMediator();
const user1 = new User("Alice");
const user2 = new User("Bob");
mediator.addUser(user1);
mediator.addUser(user2);
user1.send("Hi Bob!", user2);

// ============================================
// 4. SINGLETON PATTERN
// ============================================
// Single instance for configuration/logging

class Logger {
  constructor() {
    if (Logger.instance) {
      return Logger.instance;
    }
    this.logs = [];
    Logger.instance = this;
  }

  log(message) {
    this.logs.push({ message, timestamp: Date.now() });
    console.log(`[LOG] ${message}`);
  }

  getLogs() {
    return this.logs;
  }
}

// Usage
const logger1 = new Logger();
const logger2 = new Logger();
logger1.log("System started");
console.log(logger1 === logger2); // true

// ============================================
// 5. PROXY PATTERN
// ============================================
// Controls access to another object

class APIService {
  request(endpoint) {
    return `Data from ${endpoint}`;
  }
}

class CachedAPIProxy {
  constructor() {
    this.api = new APIService();
    this.cache = {};
  }

  request(endpoint) {
    if (this.cache[endpoint]) {
      console.log("Returning cached data");
      return this.cache[endpoint];
    }
    console.log("Fetching fresh data");
    const data = this.api.request(endpoint);
    this.cache[endpoint] = data;
    return data;
  }
}

// Usage
const api = new CachedAPIProxy();
api.request("/users"); // Fetching fresh data
api.request("/users"); // Returning cached data

// ============================================
// 6. FACADE PATTERN
// ============================================
// Simplified interface to complex subsystem

class CPU {
  freeze() {
    console.log("CPU frozen");
  }
  execute() {
    console.log("CPU executing");
  }
}

class Memory {
  load() {
    console.log("Memory loaded");
  }
}

class HardDrive {
  read() {
    console.log("HardDrive reading");
  }
}

class ComputerFacade {
  constructor() {
    this.cpu = new CPU();
    this.memory = new Memory();
    this.hardDrive = new HardDrive();
  }

  start() {
    this.cpu.freeze();
    this.memory.load();
    this.hardDrive.read();
    this.cpu.execute();
    console.log("Computer started!");
  }
}

// Usage
const computer = new ComputerFacade();
computer.start(); // Simple interface to complex startup

// ============================================
// 7. ADAPTER PATTERN
// ============================================
// Makes incompatible interfaces work together

class OldAPI {
  getData() {
    return { data: "old format" };
  }
}

class NewAPIAdapter {
  constructor(oldAPI) {
    this.oldAPI = oldAPI;
  }

  fetchData() {
    const oldData = this.oldAPI.getData();
    return {
      result: oldData.data,
      status: "success",
      timestamp: Date.now(),
    };
  }
}

// Usage
const oldAPI = new OldAPI();
const adapter = new NewAPIAdapter(oldAPI);
console.log(adapter.fetchData()); // New format
