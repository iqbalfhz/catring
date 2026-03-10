/**
 * form.js
 * Form validation and WhatsApp integration for contact page
 *
 * Dependencies: utils.js (for logging and helpers)
 * Author: Cici Catring Dev Team
 * Last Updated: March 12, 2026
 */

import { logSuccess, logError, logInfo, getElement } from "./utils.js";

// ==========================================
// VALIDATION UTILITIES
// ==========================================

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate Indonesian phone number
 * Accepts: 08xx, +62, 62, with 10-13 digits
 */
function isValidPhone(phone) {
  const phoneRegex = /^(\+?62|0)8[0-9]{8,11}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ""));
}

/**
 * Validate date is in the future (min H+2)
 */
function isValidEventDate(dateString) {
  const selectedDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Calculate minimum date (H+2)
  const minDate = new Date(today);
  minDate.setDate(today.getDate() + 2);

  return selectedDate >= minDate;
}

/**
 * Validate pax number (min 20)
 */
function isValidPax(pax) {
  const paxNumber = parseInt(pax, 10);
  return !isNaN(paxNumber) && paxNumber >= 20;
}

// ==========================================
// UI FEEDBACK
// ==========================================

/**
 * Show error message for a field
 */
function showError(fieldId, errorId, message) {
  const field = getElement(`#${fieldId}`);
  const errorLabel = getElement(`#${errorId}`);

  if (field) {
    field.classList.add("input-error", "border-error");
  }
  if (errorLabel) {
    errorLabel.classList.remove("hidden");
    if (message) {
      errorLabel.querySelector(".label-text-alt").textContent = message;
    }
  }
}

/**
 * Hide error message for a field
 */
function hideError(fieldId, errorId) {
  const field = getElement(`#${fieldId}`);
  const errorLabel = getElement(`#${errorId}`);

  if (field) {
    field.classList.remove("input-error", "border-error");
  }
  if (errorLabel) {
    errorLabel.classList.add("hidden");
  }
}

/**
 * Show form-level alert
 */
function showAlert(message, type = "error") {
  const alertBox = getElement("#form-alert");
  const alertMessage = getElement("#alert-message");

  if (alertBox && alertMessage) {
    alertBox.classList.remove(
      "hidden",
      "alert-error",
      "alert-success",
      "alert-warning",
    );
    alertBox.classList.add(`alert-${type}`);
    alertMessage.textContent = message;
  }
}

/**
 * Hide form-level alert
 */
function hideAlert() {
  const alertBox = getElement("#form-alert");
  if (alertBox) {
    alertBox.classList.add("hidden");
  }
}

// ==========================================
// FORM VALIDATION
// ==========================================

/**
 * Validate entire form
 * Returns object: { isValid: boolean, errors: array }
 */
function validateForm(formData) {
  const errors = [];

  // Name validation
  if (!formData.name || formData.name.trim().length < 3) {
    showError("name", "name-error", "Nama minimal 3 karakter");
    errors.push("name");
  } else {
    hideError("name", "name-error");
  }

  // Email validation
  if (!formData.email || !isValidEmail(formData.email)) {
    showError("email", "email-error", "Format email tidak valid");
    errors.push("email");
  } else {
    hideError("email", "email-error");
  }

  // Phone validation
  if (!formData.phone || !isValidPhone(formData.phone)) {
    showError(
      "phone",
      "phone-error",
      "Nomor WhatsApp tidak valid (contoh: 08123456789)",
    );
    errors.push("phone");
  } else {
    hideError("phone", "phone-error");
  }

  // Event date validation
  if (!formData.eventDate) {
    showError("event-date", "date-error", "Tanggal acara harus diisi");
    errors.push("eventDate");
  } else if (!isValidEventDate(formData.eventDate)) {
    showError(
      "event-date",
      "date-error",
      "Pemesanan minimal H-2 (2 hari sebelum acara)",
    );
    errors.push("eventDate");
  } else {
    hideError("event-date", "date-error");
  }

  // Pax validation
  if (!formData.pax || !isValidPax(formData.pax)) {
    showError("pax", "pax-error", "Minimum order 20 porsi");
    errors.push("pax");
  } else {
    hideError("pax", "pax-error");
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

// ==========================================
// WHATSAPP MESSAGE BUILDER
// ==========================================

/**
 * Format date to Indonesian locale
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: "numeric", month: "long", day: "numeric" };
  return date.toLocaleDateString("id-ID", options);
}

/**
 * Build WhatsApp message from form data
 */
function buildWhatsAppMessage(formData) {
  let message = `Halo Cici Catring, saya ingin memesan catering:\n\n`;

  message += `📋 *DETAIL PEMESANAN*\n`;
  message += `━━━━━━━━━━━━━━━━━━━\n`;
  message += `👤 Nama: ${formData.name}\n`;
  message += `📧 Email: ${formData.email}\n`;
  message += `📱 WhatsApp: ${formData.phone}\n`;
  message += `📅 Tanggal Acara: ${formatDate(formData.eventDate)}\n`;
  message += `👥 Jumlah Porsi: ${formData.pax} pax\n`;

  if (formData.package) {
    message += `📦 Paket Diminati: ${formData.package}\n`;
  }

  if (formData.message && formData.message.trim()) {
    message += `\n💬 *DETAIL ACARA:*\n${formData.message.trim()}\n`;
  }

  message += `\nMohon informasi penawaran detail dan final quote. Terima kasih! 🙏`;

  return encodeURIComponent(message);
}

// ==========================================
// FORM SUBMISSION HANDLER
// ==========================================

/**
 * Handle form submit event
 */
function handleFormSubmit(event) {
  event.preventDefault();
  hideAlert();

  // Get form data
  const form = event.target;
  const formData = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    eventDate: form.eventDate.value,
    pax: form.pax.value,
    package: form.package.value,
    message: form.message.value.trim(),
  };

  logInfo("Form submission attempt with data:", formData);

  // Validate form
  const validation = validateForm(formData);

  if (!validation.isValid) {
    showAlert(
      `⚠️ Mohon perbaiki ${validation.errors.length} field yang belum valid`,
      "warning",
    );
    logError("Form validation failed:", validation.errors);

    // Scroll to first error
    const firstErrorField = getElement(`#${validation.errors[0]}`);
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
      firstErrorField.focus();
    }
    return;
  }

  // Build WhatsApp URL
  const message = buildWhatsAppMessage(formData);
  const whatsappURL = `https://wa.me/6282124590919?text=${message}`;

  // Open WhatsApp
  logSuccess("Form valid! Opening WhatsApp...");
  window.open(whatsappURL, "_blank");

  // Show success message
  showAlert(
    "✅ Form berhasil! Anda akan diarahkan ke WhatsApp. Silakan kirim pesan untuk mendapat respon cepat dari tim kami.",
    "success",
  );

  // Optional: Reset form after 2 seconds
  setTimeout(() => {
    form.reset();
    hideAlert();
    logInfo("Form reset after successful submission");
  }, 2000);
}

/**
 * Handle form reset event
 */
function handleFormReset() {
  // Hide all error messages
  ["name", "email", "phone", "event-date", "pax"].forEach((fieldId) => {
    hideError(fieldId, `${fieldId === "event-date" ? "date" : fieldId}-error`);
  });

  hideAlert();
  logInfo("Form reset");
}

// ==========================================
// REAL-TIME VALIDATION (Optional)
// ==========================================

/**
 * Add real-time validation on blur
 */
function addRealtimeValidation() {
  // Name validation on blur
  const nameField = getElement("#name");
  if (nameField) {
    nameField.addEventListener("blur", (e) => {
      const value = e.target.value.trim();
      if (value.length > 0 && value.length < 3) {
        showError("name", "name-error", "Nama minimal 3 karakter");
      } else if (value.length >= 3) {
        hideError("name", "name-error");
      }
    });
  }

  // Email validation on blur
  const emailField = getElement("#email");
  if (emailField) {
    emailField.addEventListener("blur", (e) => {
      const value = e.target.value.trim();
      if (value.length > 0 && !isValidEmail(value)) {
        showError("email", "email-error", "Format email tidak valid");
      } else if (isValidEmail(value)) {
        hideError("email", "email-error");
      }
    });
  }

  // Phone validation on blur
  const phoneField = getElement("#phone");
  if (phoneField) {
    phoneField.addEventListener("blur", (e) => {
      const value = e.target.value.trim();
      if (value.length > 0 && !isValidPhone(value)) {
        showError(
          "phone",
          "phone-error",
          "Nomor tidak valid (contoh: 08123456789)",
        );
      } else if (isValidPhone(value)) {
        hideError("phone", "phone-error");
      }
    });
  }

  // Pax validation on blur
  const paxField = getElement("#pax");
  if (paxField) {
    paxField.addEventListener("blur", (e) => {
      const value = e.target.value;
      if (value && !isValidPax(value)) {
        showError("pax", "pax-error", "Minimum order 20 porsi");
      } else if (isValidPax(value)) {
        hideError("pax", "pax-error");
      }
    });
  }
}

// ==========================================
// INITIALIZATION
// ==========================================

/**
 * Initialize form validation and handlers
 */
function initContactForm() {
  try {
    const form = getElement("#contact-form");

    // Check if we're on the contact page
    if (!form) {
      logInfo(
        "Contact form not found - skipping initialization (not on contact page)",
      );
      return;
    }

    // Attach submit handler
    form.addEventListener("submit", handleFormSubmit);

    // Attach reset handler
    form.addEventListener("reset", handleFormReset);

    // Add real-time validation
    addRealtimeValidation();

    // Set minimum date for event date field (H+2)
    const eventDateField = getElement("#event-date");
    if (eventDateField) {
      const today = new Date();
      const minDate = new Date(today);
      minDate.setDate(today.getDate() + 2);

      const minDateString = minDate.toISOString().split("T")[0];
      eventDateField.setAttribute("min", minDateString);
      logInfo(`Event date minimum set to: ${minDateString}`);
    }

    logSuccess("Contact form initialized successfully");
  } catch (error) {
    logError("Failed to initialize contact form:", error);
  }
}

// ==========================================
// AUTO-INITIALIZATION
// ==========================================

// Run initialization when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initContactForm);
} else {
  // DOM is already ready
  initContactForm();
}

// Export functions for testing (optional)
export { validateForm, buildWhatsAppMessage, isValidEmail, isValidPhone };
