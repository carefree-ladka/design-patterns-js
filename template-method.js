// TEMPLATE METHOD PATTERN
// Define skeleton of algorithm, let subclasses override steps

/**
 * @class DataProcessor
 * @description Use when you have an algorithm with invariant steps but some steps need customization.
 * Common for: frameworks, data processing pipelines, test frameworks, game loops.
 */
class DataProcessor {
  /**
   * @description Template method defining algorithm skeleton
   */
  process() {
    this.readData();
    this.processData();
    this.saveData();
  }
  
  readData() {
    console.log('Reading data');
  }
  
  processData() {
    throw new Error('Must implement processData');
  }
  
  saveData() {
    console.log('Saving data');
  }
}

/**
 * @class CSVProcessor
 * @description Processes CSV data.
 */
class CSVProcessor extends DataProcessor {
  processData() {
    console.log('Processing CSV data');
  }
}

/**
 * @class JSONProcessor
 * @description Processes JSON data.
 */
class JSONProcessor extends DataProcessor {
  processData() {
    console.log('Processing JSON data');
  }
}

// Usage
const csv = new CSVProcessor();
csv.process();
// Reading data
// Processing CSV data
// Saving data

const json = new JSONProcessor();
json.process();
// Reading data
// Processing JSON data
// Saving data
