// MEDIATOR PATTERN
// Centralizes complex communications

/**
 * @class ChatMediator
 * @description Use when objects need to communicate but you want to avoid tight coupling between them.
 * Common for: chat systems, air traffic control, UI component coordination, workflow engines.
 */
class ChatMediator {
  constructor() {
    this.users = [];
  }

  /**
   * @param {User} user - User to add
   */
  addUser(user) {
    this.users.push(user);
    user.setMediator(this);
  }

  /**
   * @param {string} message - Message content
   * @param {User} from - Sender
   * @param {User} to - Receiver (optional, broadcasts if null)
   */
  sendMessage(message, from, to) {
    if (to) {
      to.receive(message, from);
    } else {
      this.users.forEach(user => {
        if (user !== from) user.receive(message, from);
      });
    }
  }
}

/**
 * @class User
 * @description Colleague class that communicates through mediator.
 */
class User {
  /**
   * @param {string} name - User name
   */
  constructor(name) {
    this.name = name;
    this.mediator = null;
  }

  /**
   * @param {ChatMediator} mediator - Mediator instance
   */
  setMediator(mediator) {
    this.mediator = mediator;
  }

  /**
   * @param {string} message - Message to send
   * @param {User} to - Recipient
   */
  send(message, to) {
    this.mediator.sendMessage(message, this, to);
  }

  /**
   * @param {string} message - Received message
   * @param {User} from - Sender
   */
  receive(message, from) {
    console.log(`${this.name} received from ${from.name}: ${message}`);
  }
}

// Usage
const mediator = new ChatMediator();
const user1 = new User('Alice');
const user2 = new User('Bob');
mediator.addUser(user1);
mediator.addUser(user2);
user1.send('Hi Bob!', user2);
