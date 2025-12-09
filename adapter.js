// ADAPTER PATTERN
// Makes incompatible interfaces work together

/**
 * @class OldAPI
 * @description Existing interface that needs adaptation.
 */
class OldAPI {
  /**
   * @returns {Object} Data in old format
   */
  getData() {
    return { data: 'old format' };
  }
}

/**
 * @class NewAPIAdapter
 * @description Use when you need to make incompatible interfaces work together.
 * Common for: integrating third-party libraries, legacy code integration, API versioning.
 */
class NewAPIAdapter {
  /**
   * @param {OldAPI} oldAPI - Old API instance
   */
  constructor(oldAPI) {
    this.oldAPI = oldAPI;
  }

  /**
   * @returns {Object} Data in new format
   */
  fetchData() {
    const oldData = this.oldAPI.getData();
    return {
      result: oldData.data,
      status: 'success',
      timestamp: Date.now()
    };
  }
}

// Usage
const oldAPI = new OldAPI();
const adapter = new NewAPIAdapter(oldAPI);
console.log(adapter.fetchData()); // New format
