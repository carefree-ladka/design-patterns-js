// CHAIN OF RESPONSIBILITY PATTERN
// Pass request along chain of handlers

/**
 * @class Handler
 * @description Use when multiple objects can handle a request and the handler is determined at runtime.
 * Common for: middleware, event bubbling, logging chains, validation pipelines, approval workflows.
 */
class Handler {
  /**
   * @param {Handler} handler - Next handler in chain
   * @returns {Handler} The handler that was set
   */
  setNext(handler) {
    this.nextHandler = handler;
    return handler;
  }
  
  /**
   * @param {Object} request - Request to handle
   * @returns {*} Result of handling
   */
  handle(request) {
    if (this.nextHandler) {
      return this.nextHandler.handle(request);
    }
    return null;
  }
}

/**
 * @class AuthHandler
 * @description Handles authentication.
 */
class AuthHandler extends Handler {
  handle(request) {
    if (!request.isAuthenticated) {
      console.log('Auth failed');
      return false;
    }
    console.log('Auth passed');
    return super.handle(request);
  }
}

/**
 * @class ValidationHandler
 * @description Handles validation.
 */
class ValidationHandler extends Handler {
  handle(request) {
    if (!request.isValid) {
      console.log('Validation failed');
      return false;
    }
    console.log('Validation passed');
    return super.handle(request);
  }
}

/**
 * @class ProcessHandler
 * @description Processes the request.
 */
class ProcessHandler extends Handler {
  handle(request) {
    console.log('Processing request');
    return true;
  }
}

// Usage
const auth = new AuthHandler();
const validation = new ValidationHandler();
const process = new ProcessHandler();

auth.setNext(validation).setNext(process);

auth.handle({ isAuthenticated: true, isValid: true });
// Auth passed
// Validation passed
// Processing request
