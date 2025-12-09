# SOLID Principles in JavaScript

The five SOLID principles for object-oriented design.

## 📚 The SOLID Principles

### 1. **[Single Responsibility Principle (SRP)](1-single-responsibility.js)**
**A class should have only one reason to change**
- Each class should have one job or responsibility
- Example: Separate User, UserRepository, EmailService

### 2. **[Open-Closed Principle (OCP)](2-open-closed.js)**
**Open for extension, closed for modification**
- Add new functionality without changing existing code
- Example: Shape hierarchy with area() method

### 3. **[Liskov Substitution Principle (LSP)](3-liskov-substitution.js)**
**Subtypes must be substitutable for their base types**
- Child classes should not break parent class behavior
- Example: Bird hierarchy (FlyingBird vs Penguin)

### 4. **[Interface Segregation Principle (ISP)](4-interface-segregation.js)**
**Clients should not depend on interfaces they don't use**
- Many specific interfaces are better than one general interface
- Example: HumanWorker vs RobotWorker

### 5. **[Dependency Inversion Principle (DIP)](5-dependency-inversion.js)**
**Depend on abstractions, not concretions**
- High-level modules should not depend on low-level modules
- Example: UserService depends on Database abstraction

## 🚀 Usage

```bash
node 1-single-responsibility.js
node 2-open-closed.js
node 3-liskov-substitution.js
node 4-interface-segregation.js
node 5-dependency-inversion.js
```

## 💡 Quick Reference

| Principle | Key Question |
|-----------|-------------|
| **SRP** | Does this class have more than one reason to change? |
| **OCP** | Can I add features without modifying existing code? |
| **LSP** | Can I replace parent with child without breaking code? |
| **ISP** | Am I forcing classes to implement unused methods? |
| **DIP** | Am I depending on concrete implementations? |
