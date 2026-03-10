# 💻 JavaScript Guide - ES6 Modules

## Overview

JavaScript is modularized into 3 files:

1. **main.js** - Entry point, initialization
2. **utils.js** - Helper functions
3. **interactions.js** - Event handlers, DOM manipulation

## Module System (ES6)

### Export (utils.js)

```javascript
export function getElement(selector) {
  return document.querySelector(selector);
}

export const logSuccess = (msg) => {
  console.log(`✅ ${msg}`);
};
```

### Import (main.js)

```javascript
import { getElement, logSuccess } from "./utils.js";

getElement(".hero");
logSuccess("Page loaded!");
```

### Script Tag Type

```html
<script type="module" src="assets/js/main.js"></script>
```

**Note**: Must use `type="module"` for ES6 import/export

## Utils (`utils.js`)

### Logging

```javascript
export function logSuccess(message) {
  console.log(`✅ ${message}`);
}

export function logError(message) {
  console.error(`❌ ${message}`);
}

export function logInfo(message) {
  console.info(`ℹ️ ${message}`);
}
```

### DOM Selection

```javascript
// Single element
export function getElement(selector) {
  const el = document.querySelector(selector);
  if (!el) {
    logError(`Element not found: ${selector}`);
  }
  return el;
}

// Multiple elements
export function getElements(selector) {
  return document.querySelectorAll(selector);
}
```

### Event Listener Safe

```javascript
export function addEventListenerSafe(selector, event, callback) {
  const element = getElement(selector);
  if (element) {
    element.addEventListener(event, callback);
    logSuccess(`Event listener added: ${event} on ${selector}`);
  }
}
```

### Local Storage

```javascript
export function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    logSuccess(`Data saved: ${key}`);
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
```

## Interactions (`interactions.js`)

### Smooth Scroll

```javascript
export function initSmoothScroll() {
  const anchors = getElements('a[href^="#"]');

  anchors.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  logSuccess(`Smooth scroll initialized for ${anchors.length} links`);
}
```

### Lazy Loading

```javascript
export function initLazyLoading() {
  const images = getElements("img[data-src]");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add("fade-in");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
    logSuccess(`Lazy loading initialized`);
  }
}
```

### Mobile Menu (DaisyUI)

```javascript
export function initMobileMenu() {
  // DaisyUI dropdown handles this automatically
  logSuccess("Mobile menu ready (DaisyUI)");
}
```

### Scroll to Top

```javascript
export function initScrollToTop() {
  const scrollBtn = document.getElementById("scrollToTopBtn");

  if (!scrollBtn) return;

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  logSuccess("Scroll to top initialized");
}
```

## Main Entry Point (main.js)

```javascript
import { logSuccess, logError, logInfo } from "./utils.js";
import {
  initSmoothScroll,
  initMobileMenu,
  initLazyLoading,
  initScrollToTop,
} from "./interactions.js";

function initApp() {
  logSuccess("Cici Catring website loaded! 🍽️");
  logInfo("Initializing features...");

  try {
    initSmoothScroll();
  } catch (e) {
    logError("Smooth scroll: " + e.message);
  }

  try {
    initMobileMenu();
  } catch (e) {
    logError("Mobile menu: " + e.message);
  }

  try {
    initLazyLoading();
  } catch (e) {
    logError("Lazy loading: " + e.message);
  }

  try {
    initScrollToTop();
  } catch (e) {
    logError("Scroll to top: " + e.message);
  }

  logSuccess("All features initialized! ✨");
}

// Run on DOM ready
document.addEventListener("DOMContentLoaded", initApp);

// Log when fully loaded
window.addEventListener("load", () => {
  logSuccess("Page fully loaded 📦");
});
```

## Adding New Functions

### Step 1: Add to utils.js

```javascript
export function myNewHelper(param) {
  console.log(`Helper called with: ${param}`);
}
```

### Step 2: Import in interactions.js

```javascript
import { myNewHelper } from "./utils.js";

export function myNewInteraction() {
  myNewHelper("test");
}
```

### Step 3: Call in main.js

```javascript
import { myNewInteraction } from "./interactions.js";

function initApp() {
  myNewInteraction();
}
```

## Best Practices

1. **Use meaningful names**

   ```javascript
   // Good
   export function calculateTotalPrice(porsi, pricePerPorsi) {}

   // Bad
   export function calc(a, b) {}
   ```

2. **Keep functions small & focused**

   ```javascript
   // Good - one responsibility
   export function validateEmail(email) {
     return email.includes("@");
   }

   // Bad - does too much
   export function validate(data) {
     // validate email, phone, date, etc...
   }
   ```

3. **Error handling**

   ```javascript
   export function safeOperation(fn) {
     try {
       return fn();
     } catch (e) {
       logError(`Operation failed: ${e.message}`);
       return null;
     }
   }
   ```

4. **Document complex functions**
   ```javascript
   /**
    * Calculate catering price estimate
    * @param {number} porsi - Number of servings
    * @param {number} pricePerPorsi - Price per serving
    * @returns {number} Total price
    */
   export function calculatePrice(porsi, pricePerPorsi) {
     return porsi * pricePerPorsi;
   }
   ```

## Debugging JavaScript

**Browser DevTools (F12)**

- Console tab: errors, logs
- Sources tab: set breakpoints
- Debugger: step through code
- Network tab: see API calls

**Common Issues**

- `Uncaught SyntaxError`: typo, missing comma/bracket
- `Uncaught TypeError` : undefined variable or function
- `Module not found`: wrong import path
- Race condition: async timing issues

---

Next: See `DAILY-CHECKLIST.md` for execution tasks
