// MEMENTO PATTERN
// Save and restore object state

/**
 * @class EditorMemento
 * @description Stores state snapshot.
 */
class EditorMemento {
  constructor(content) {
    this.content = content;
  }
  
  getContent() {
    return this.content;
  }
}

/**
 * @class Editor
 * @description Use when you need to save and restore object state without violating encapsulation.
 * Common for: undo/redo, snapshots, checkpoints, transaction rollback.
 */
class Editor {
  constructor() {
    this.content = '';
  }
  
  /**
   * @param {string} text - Text to add
   */
  type(text) {
    this.content += text;
  }
  
  /**
   * @returns {EditorMemento} Memento with current state
   */
  save() {
    return new EditorMemento(this.content);
  }
  
  /**
   * @param {EditorMemento} memento - Memento to restore from
   */
  restore(memento) {
    this.content = memento.getContent();
  }
  
  /**
   * @returns {string} Current content
   */
  getContent() {
    return this.content;
  }
}

class History {
  constructor() {
    this.mementos = [];
  }
  
  push(memento) {
    this.mementos.push(memento);
  }
  
  pop() {
    return this.mementos.pop();
  }
}

// Usage
const editor = new Editor();
const history = new History();

editor.type('Hello ');
history.push(editor.save());

editor.type('World');
console.log(editor.getContent()); // Hello World

editor.restore(history.pop());
console.log(editor.getContent()); // Hello
