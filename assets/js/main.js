/* ============================================
   MAIN APPLICATION ENTRY POINT
   ============================================ */

import { logSuccess, logError, logInfo } from "./utils.js";
import {
  initSmoothScroll,
  initMobileMenu,
  initLazyLoading,
  initScrollToTop,
} from "./interactions.js";

/**
 * Initialize application on DOM ready
 */
function initApp() {
  logSuccess("Cici Catring website loaded! 🍽️");
  logInfo("Initializing features...");

  // Initialize all features
  try {
    initSmoothScroll();
  } catch (e) {
    logError("Smooth scroll init failed: " + e.message);
  }

  try {
    initMobileMenu();
  } catch (e) {
    logError("Mobile menu init failed: " + e.message);
  }

  try {
    initLazyLoading();
  } catch (e) {
    logError("Lazy loading init failed: " + e.message);
  }

  try {
    initScrollToTop();
  } catch (e) {
    logError("Scroll to top init failed: " + e.message);
  }

  logSuccess("All features initialized! ✨");
}

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", initApp);

// Log when fully loaded
window.addEventListener("load", () => {
  logSuccess("Page fully loaded with all resources 📦");
});
