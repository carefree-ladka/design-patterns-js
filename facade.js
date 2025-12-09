// FACADE PATTERN
// Simplified interface to complex subsystem

/**
 * @class CPU
 * @description Complex subsystem component.
 */
class CPU {
  freeze() { console.log('CPU frozen'); }
  execute() { console.log('CPU executing'); }
}

/**
 * @class Memory
 * @description Complex subsystem component.
 */
class Memory {
  load() { console.log('Memory loaded'); }
}

/**
 * @class HardDrive
 * @description Complex subsystem component.
 */
class HardDrive {
  read() { console.log('HardDrive reading'); }
}

/**
 * @class ComputerFacade
 * @description Use when you need to provide a simple interface to a complex subsystem.
 * Common for: library wrappers, API simplification, legacy system integration, complex initialization.
 */
class ComputerFacade {
  constructor() {
    this.cpu = new CPU();
    this.memory = new Memory();
    this.hardDrive = new HardDrive();
  }

  /**
   * @description Starts the computer by coordinating all subsystems
   */
  start() {
    this.cpu.freeze();
    this.memory.load();
    this.hardDrive.read();
    this.cpu.execute();
    console.log('Computer started!');
  }
}

// Usage
const computer = new ComputerFacade();
computer.start(); // Simple interface to complex startup
