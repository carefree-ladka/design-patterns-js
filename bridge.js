// BRIDGE PATTERN
// Separate abstraction from implementation

/**
 * @class Device
 * @description Implementation interface.
 */
class Device {
  turnOn() {}
  turnOff() {}
}

/**
 * @class TV
 * @description TV device implementation.
 */
class TV extends Device {
  turnOn() {
    console.log('TV is ON');
  }
  turnOff() {
    console.log('TV is OFF');
  }
}

/**
 * @class Radio
 * @description Radio device implementation.
 */
class Radio extends Device {
  turnOn() {
    console.log('Radio is ON');
  }
  turnOff() {
    console.log('Radio is OFF');
  }
}

/**
 * @class RemoteControl
 * @description Use when you want to separate abstraction from implementation so both can vary independently.
 * Common for: cross-platform apps, device drivers, UI themes, database drivers.
 */
class RemoteControl {
  /**
   * @param {Device} device - Device to control
   */
  constructor(device) {
    this.device = device;
  }
  
  togglePower() {
    console.log('Toggle power');
  }
}

/**
 * @class AdvancedRemote
 * @description Advanced remote with additional features.
 */
class AdvancedRemote extends RemoteControl {
  mute() {
    console.log('Device muted');
  }
}

// Usage
const tv = new TV();
const remote = new AdvancedRemote(tv);
remote.device.turnOn(); // TV is ON
remote.mute(); // Device muted
