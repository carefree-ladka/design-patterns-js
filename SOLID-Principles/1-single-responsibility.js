// SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// A class should have only one reason to change

// ❌ BAD: Multiple responsibilities
class UserBad {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  
  save() {
    console.log('Saving to database...');
  }
  
  sendEmail() {
    console.log('Sending email...');
  }
}

// ✅ GOOD: Single responsibility per class
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

class UserRepository {
  save(user) {
    console.log(`Saving ${user.name} to database...`);
  }
}

class EmailService {
  sendEmail(user) {
    console.log(`Sending email to ${user.email}...`);
  }
}

// Usage
const user = new User('John', 'john@example.com');
const repo = new UserRepository();
const emailService = new EmailService();

repo.save(user);
emailService.sendEmail(user);
