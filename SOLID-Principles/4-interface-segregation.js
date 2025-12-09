// INTERFACE SEGREGATION PRINCIPLE (ISP)
// Clients should not depend on interfaces they don't use

// ❌ BAD: Fat interface
class WorkerBad {
  work() {}
  eat() {}
  sleep() {}
}

class RobotWorkerBad extends WorkerBad {
  work() {
    console.log('Robot working...');
  }
  eat() {
    throw new Error('Robots do not eat!');
  }
  sleep() {
    throw new Error('Robots do not sleep!');
  }
}

// ✅ GOOD: Segregated interfaces
class HumanWorker {
  work() {
    console.log('Human working...');
  }
  eat() {
    console.log('Human eating...');
  }
  sleep() {
    console.log('Human sleeping...');
  }
}

class RobotWorker {
  work() {
    console.log('Robot working...');
  }
  charge() {
    console.log('Robot charging...');
  }
}

// Usage
const human = new HumanWorker();
human.work();
human.eat();
human.sleep();

const robot = new RobotWorker();
robot.work();
robot.charge();
