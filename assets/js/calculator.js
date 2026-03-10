/**
 * calculator.js
 * Price estimator logic for Cici Catring menu page
 *
 * Dependencies: utils.js (for logging and helpers)
 * Author: Cici Catring Dev Team
 * Last Updated: March 11, 2026
 */

import {
  logSuccess,
  logError,
  logInfo,
  getElement,
  formatNumber,
} from "./utils.js";

// ==========================================
// STATE MANAGEMENT
// ==========================================

const state = {
  porsi: 50,
  pricePerPax: 40000,
  packageName: "Prasmanan",
  addons: {
    decoration: { selected: false, price: 500000, name: "Dekorasi meja" },
    staff: { selected: false, price: 1000000, name: "Tambahan staff 5 orang" },
    equipment: { selected: false, price: 750000, name: "Sewa peralatan makan" },
  },
};

// ==========================================
// CALCULATION LOGIC
// ==========================================

/**
 * Calculate subtotal (porsi × price per pax)
 */
function calculateSubtotal() {
  return state.porsi * state.pricePerPax;
}

/**
 * Calculate total addon price
 */
function calculateAddonTotal() {
  let total = 0;
  Object.values(state.addons).forEach((addon) => {
    if (addon.selected) {
      total += addon.price;
    }
  });
  return total;
}

/**
 * Calculate grand total (subtotal + addons)
 */
function calculateGrandTotal() {
  return calculateSubtotal() + calculateAddonTotal();
}

/**
 * Format Rupiah currency
 */
function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

// ==========================================
// UI UPDATE
// ==========================================

/**
 * Update all price displays in the UI
 */
function updatePriceDisplay() {
  const subtotal = calculateSubtotal();
  const addonTotal = calculateAddonTotal();
  const grandTotal = calculateGrandTotal();

  // Update subtotal
  const subtotalEl = getElement("#subtotal-display");
  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);

  // Update addon total
  const addonTotalEl = getElement("#addon-total-display");
  if (addonTotalEl) addonTotalEl.textContent = formatRupiah(addonTotal);

  // Update grand total
  const totalEl = getElement("#total-display");
  if (totalEl) totalEl.textContent = formatRupiah(grandTotal);

  logInfo(
    `Calculator updated: ${state.porsi} pax × ${formatRupiah(state.pricePerPax)} + addons ${formatRupiah(addonTotal)} = ${formatRupiah(grandTotal)}`,
  );
}

/**
 * Update porsi display when slider changes
 */
function updatePorsiDisplay(value) {
  const porsiDisplay = getElement("#porsi-display");
  if (porsiDisplay) {
    porsiDisplay.textContent = value;
  }
}

// ==========================================
// EVENT HANDLERS
// ==========================================

/**
 * Handle slider input (porsi)
 */
function handlePorsiChange(event) {
  const value = parseInt(event.target.value, 10);
  state.porsi = value;
  updatePorsiDisplay(value);
  updatePriceDisplay();
}

/**
 * Handle package selection change
 */
function handlePackageChange(event) {
  const selectEl = event.target;
  state.pricePerPax = parseInt(selectEl.value, 10);

  // Get the selected package name from the option text
  const selectedOption = selectEl.options[selectEl.selectedIndex];
  state.packageName = selectedOption.textContent.split(" - ")[0];

  updatePriceDisplay();
}

/**
 * Handle addon checkbox toggle
 */
function handleAddonChange(event, addonKey) {
  state.addons[addonKey].selected = event.target.checked;
  updatePriceDisplay();
}

/**
 * Build WhatsApp message with calculator data
 */
function buildWhatsAppMessage() {
  const subtotal = calculateSubtotal();
  const addonTotal = calculateAddonTotal();
  const grandTotal = calculateGrandTotal();

  let message = `Halo Cici Catring, saya tertarik untuk memesan:\n\n`;
  message += `📦 *Paket:* ${state.packageName}\n`;
  message += `👥 *Jumlah Porsi:* ${state.porsi} pax\n`;
  message += `💰 *Harga per Porsi:* ${formatRupiah(state.pricePerPax)}\n`;
  message += `📊 *Subtotal:* ${formatRupiah(subtotal)}\n\n`;

  // Add selected addons
  const selectedAddons = Object.values(state.addons).filter(
    (addon) => addon.selected,
  );
  if (selectedAddons.length > 0) {
    message += `*Tambahan:*\n`;
    selectedAddons.forEach((addon) => {
      message += `✅ ${addon.name} - ${formatRupiah(addon.price)}\n`;
    });
    message += `\n`;
  }

  message += `💵 *Total Estimasi:* ${formatRupiah(grandTotal)}\n\n`;
  message += `Mohon informasi lebih lanjut dan final quote untuk acara saya. Terima kasih!`;

  return encodeURIComponent(message);
}

/**
 * Handle WhatsApp CTA button click
 */
function handleWhatsAppClick(event) {
  event.preventDefault();

  const message = buildWhatsAppMessage();
  const whatsappURL = `https://wa.me/6282124590919?text=${message}`;

  window.open(whatsappURL, "_blank");
  logSuccess("WhatsApp quote request opened with calculator data");
}

// ==========================================
// INITIALIZATION
// ==========================================

/**
 * Initialize calculator on page load
 */
function initCalculator() {
  try {
    // Get all elements
    const porsiSlider = getElement("#porsi-slider");
    const packageSelect = getElement("#package-select");
    const addonDecoration = getElement("#addon-decoration");
    const addonStaff = getElement("#addon-staff");
    const addonEquipment = getElement("#addon-equipment");
    const whatsappBtn = getElement("#whatsapp-quote-btn");

    // Check if we're on the menu page
    if (!porsiSlider || !packageSelect) {
      logInfo(
        "Calculator elements not found - skipping initialization (not on menu page)",
      );
      return;
    }

    // Attach event listeners
    porsiSlider.addEventListener("input", handlePorsiChange);
    packageSelect.addEventListener("change", handlePackageChange);

    if (addonDecoration) {
      addonDecoration.addEventListener("change", (e) =>
        handleAddonChange(e, "decoration"),
      );
    }
    if (addonStaff) {
      addonStaff.addEventListener("change", (e) =>
        handleAddonChange(e, "staff"),
      );
    }
    if (addonEquipment) {
      addonEquipment.addEventListener("change", (e) =>
        handleAddonChange(e, "equipment"),
      );
    }

    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", handleWhatsAppClick);
    }

    // Initialize display with default values
    updatePorsiDisplay(state.porsi);
    updatePriceDisplay();

    logSuccess("Calculator initialized successfully");
  } catch (error) {
    logError("Failed to initialize calculator:", error);
  }
}

// ==========================================
// AUTO-INITIALIZATION
// ==========================================

// Run initialization when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCalculator);
} else {
  // DOM is already ready
  initCalculator();
}

// Export functions for testing (optional)
export {
  calculateSubtotal,
  calculateAddonTotal,
  calculateGrandTotal,
  formatRupiah,
};
