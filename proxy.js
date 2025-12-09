// PROXY PATTERN
// Controls access to another object

/**
 * @class APIService
 * @description Real subject that proxy wraps.
 */
class APIService {
  /**
   * @param {string} endpoint - API endpoint
   * @returns {string} Response data
   */
  request(endpoint) {
    return `Data from ${endpoint}`;
  }
}

/**
 * @class CachedAPIProxy
 * @description Use when you need to control access, add caching, lazy loading, or logging to an object.
 * Common for: API caching, lazy initialization, access control, virtual proxies, logging.
 */
class CachedAPIProxy {
  constructor() {
    this.api = new APIService();
    this.cache = {};
  }

  /**
   * @param {string} endpoint - API endpoint
   * @returns {string} Cached or fresh data
   */
  request(endpoint) {
    if (this.cache[endpoint]) {
      console.log('Returning cached data');
      return this.cache[endpoint];
    }
    console.log('Fetching fresh data');
    const data = this.api.request(endpoint);
    this.cache[endpoint] = data;
    return data;
  }
}

// Usage
const api = new CachedAPIProxy();
api.request('/users'); // Fetching fresh data
api.request('/users'); // Returning cached data
