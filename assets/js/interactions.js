/* ============================================
   USER INTERACTIONS & EVENTS
   ============================================ */

import { getElements, logSuccess, logError } from "./utils.js";

/**
 * Smooth scroll for anchor links
 */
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

/**
 * Mobile menu toggle (DaisyUI handles, add custom if needed)
 */
export function initMobileMenu() {
  // DaisyUI dropdown handles this
  logSuccess("Mobile menu ready (DaisyUI)");
}

/**
 * Lazy loading images (for performance)
 */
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
    logSuccess(`Lazy loading initialized for ${images.length} images`);
  }
}

/**
 * Add scroll-to-top button (future enhancement)
 */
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

  logSuccess("Scroll to top button initialized");
}
