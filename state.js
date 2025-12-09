// STATE PATTERN
// Change behavior when internal state changes

/**
 * @class State
 * @description Base state interface.
 */
class State {
  handle(context) {}
}

/**
 * @class DraftState
 * @description Draft state implementation.
 */
class DraftState extends State {
  handle(context) {
    console.log('Document is in Draft');
    context.setState(new ReviewState());
  }
}

/**
 * @class ReviewState
 * @description Review state implementation.
 */
class ReviewState extends State {
  handle(context) {
    console.log('Document is in Review');
    context.setState(new PublishedState());
  }
}

/**
 * @class PublishedState
 * @description Published state implementation.
 */
class PublishedState extends State {
  handle(context) {
    console.log('Document is Published');
  }
}

/**
 * @class Document
 * @description Use when object behavior changes based on its state and you have many state-dependent conditionals.
 * Common for: workflow systems, game character states, connection states, order processing.
 */
class Document {
  constructor() {
    this.state = new DraftState();
  }
  
  /**
   * @param {State} state - New state
   */
  setState(state) {
    this.state = state;
  }
  
  /**
   * @description Publishes document, transitioning through states
   */
  publish() {
    this.state.handle(this);
  }
}

// Usage
const doc = new Document();
doc.publish(); // Document is in Draft
doc.publish(); // Document is in Review
doc.publish(); // Document is Published
