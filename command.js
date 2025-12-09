// COMMAND PATTERN
// Encapsulate requests as objects

/**
 * @class Light
 * @description Receiver that performs actual operations.
 */
class Light {
  on() {
    console.log('Light is ON');
  }
  off() {
    console.log('Light is OFF');
  }
}

/**
 * @class LightOnCommand
 * @description Use when you need to parameterize objects with operations, queue operations, or support undo.
 * Common for: undo/redo, transaction systems, job queues, macro recording, GUI buttons.
 */
class LightOnCommand {
  /**
   * @param {Light} light - Light to control
   */
  constructor(light) {
    this.light = light;
  }
  execute() {
    this.light.on();
  }
  undo() {
    this.light.off();
  }
}

/**
 * @class LightOffCommand
 * @description Command to turn light off.
 */
class LightOffCommand {
  /**
   * @param {Light} light - Light to control
   */
  constructor(light) {
    this.light = light;
  }
  execute() {
    this.light.off();
  }
  undo() {
    this.light.on();
  }
}

/**
 * @class RemoteControl
 * @description Invoker that executes commands.
 */
class RemoteControl {
  constructor() {
    this.history = [];
  }
  /**
   * @param {Object} command - Command to execute
   */
  execute(command) {
    command.execute();
    this.history.push(command);
  }
  undo() {
    const command = this.history.pop();
    if (command) command.undo();
  }
}

// Usage
const light = new Light();
const remote = new RemoteControl();
remote.execute(new LightOnCommand(light)); // Light is ON
remote.execute(new LightOffCommand(light)); // Light is OFF
remote.undo(); // Light is ON
