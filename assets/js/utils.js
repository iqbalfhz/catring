/* ============================================
   UTILITY FUNCTIONS & HELPERS
   ============================================ */

/**
 * Logging utilities
 */
export function logSuccess(message) {
  console.log(`✅ ${message}`);
}

export function logError(message) {
  console.error(`❌ ${message}`);
}

export function logInfo(message) {
  console.info(`ℹ️ ${message}`);
}

/**
 * DOM query utilities
 */
export function getElement(selector) {
  const el = document.querySelector(selector);
  if (!el) {
    logError(`Element not found: ${selector}`);
  }
  return el;
}

export function getElements(selector) {
  return document.querySelectorAll(selector);
}

/**
 * Event listener with error handling
 */
export function addEventListenerSafe(selector, event, callback) {
  const element = getElement(selector);
  if (element) {
    element.addEventListener(event, callback);
    logSuccess(`Event listener added: ${event} on ${selector}`);
  }
}

/**
 * Storage utilities (for form data persistence, future use)
 */
export function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    logSuccess(`Data saved to localStorage: ${key}`);
  } catch (e) {
    logError(`Storage failed: ${e.message}`);
  }
}

export function getFromLocalStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (e) {
    logError(`Storage read failed: ${e.message}`);
    return null;
  }
}

/**
 * Number formatting utilities
 */
export function formatNumber(num) {
  return num.toLocaleString("id-ID");
}
