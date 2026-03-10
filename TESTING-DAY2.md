# 🧪 Testing Guide - DAY 2 Menu & Calculator

## ✅ What We Built Today

### 1. menu.html

- ✅ Complete menu page with 6 package options
- ✅ Package cards with descriptions and starting prices
- ✅ Interactive price calculator section
- ✅ WhatsApp integration with calculator data
- ✅ Responsive design (mobile-first)

### 2. calculator.js

- ✅ Real-time price calculation
- ✅ Slider for porsi selection (20-500)
- ✅ Package selection dropdown
- ✅ Optional add-ons (decoration, staff, equipment)
- ✅ WhatsApp message builder with all details
- ✅ Auto-initialization on page load

## 🧪 Testing Checklist

### Basic Calculator Function

1. **Open menu.html in browser**

   ```
   Right-click menu.html → Open with Live Server
   OR
   Double-click menu.html (opens in default browser)
   ```

2. **Test Porsi Slider**
   - [ ] Move slider left/right
   - [ ] Number display updates in real-time (top-right of slider)
   - [ ] Price updates automatically
   - [ ] Min: 20 pax, Max: 500 pax

3. **Test Package Selection**
   - [ ] Choose "Nasi Kotak" → price should update to Rp 25.000/pax
   - [ ] Choose "Prasmanan" → price should update to Rp 40.000/pax
   - [ ] Choose "Luxury Catering" → price should update to Rp 75.000/pax
   - [ ] Subtotal recalculates correctly (porsi × price per pax)

4. **Test Add-ons**
   - [ ] Check "Dekorasi meja" → addon total shows +Rp 500.000
   - [ ] Check "Tambahan staff" → addon total shows +Rp 1.000.000
   - [ ] Check "Sewa peralatan" → addon total shows +Rp 750.000
   - [ ] Uncheck addons → price returns to subtotal only
   - [ ] Grand total = Subtotal + Addons

### WhatsApp Integration

5. **Test WhatsApp Quote Button**
   - [ ] Set: 100 pax, Prasmanan, + Dekorasi meja
   - [ ] Click "Minta Penawaran Detail via WhatsApp"
   - [ ] WhatsApp Web opens in new tab
   - [ ] Message is pre-filled with:
     - Package name
     - Number of pax
     - Price per pax
     - Subtotal
     - Selected addons
     - Total estimate
   - [ ] WhatsApp number is correct: +62 821-2459-0919

### Responsive Design

6. **Test Mobile View**
   - [ ] Press F12 → Toggle device toolbar
   - [ ] Switch to "iPhone SE" or "Samsung Galaxy S20"
   - [ ] Package cards stack vertically (1 column)
   - [ ] Calculator fits screen width
   - [ ] Slider is usable on mobile
   - [ ] WhatsApp button is prominent

7. **Test Tablet View**
   - [ ] Switch to "iPad" or "iPad Pro"
   - [ ] Package cards show 2 columns
   - [ ] Calculator is centered
   - [ ] All elements are readable

8. **Test Desktop View**
   - [ ] Switch back to "Responsive" or desktop size
   - [ ] Package cards show 3 columns
   - [ ] Calculator is well-centered (max-width: 4xl)
   - [ ] Footer spans full width

### Navigation & Links

9. **Test Navbar**
   - [ ] Click "Home" → goes to index.html
   - [ ] Click "Menu" → stays on menu.html (active state)
   - [ ] Mobile hamburger menu works
   - [ ] All links functional

10. **Test Footer**
    - [ ] All navigation links work
    - [ ] WhatsApp number is visible
    - [ ] Service area & min order info is clear

## 🐛 Common Issues & Fixes

### Issue 1: Calculator not working

**Symptoms:** Slider moves but prices don't update
**Fix:** Check browser console (F12) for JavaScript errors. Ensure calculator.js is loaded.

### Issue 2: WhatsApp opens but message is empty

**Symptoms:** WhatsApp opens but chat is blank
**Fix:** Check if special characters in message are properly encoded. Calculator should use encodeURIComponent().

### Issue 3: Prices show "NaN" or "Undefined"

**Symptoms:** Display shows invalid numbers
**Fix:** Ensure all input values are parsed as integers. Check state initialization in calculator.js.

### Issue 4: Mobile menu doesn't work

**Symptoms:** Hamburger icon doesn't open menu
**Fix:** DaisyUI classes should be correct. Check that DaisyUI CDN is loaded (view page source).

### Issue 5: Images don't load

**Symptoms:** Broken image placeholders
**Fix:** We're using Picsum Photos CDN. Check internet connection. Images should load from https://picsum.photos.

## 📊 Sample Test Cases

### Test Case 1: Small Event (Arisan)

- **Input:** 30 pax, Nasi Kotak, no addons
- **Expected Subtotal:** Rp 750.000 (30 × 25.000)
- **Expected Total:** Rp 750.000

### Test Case 2: Medium Event (Birthday Party)

- **Input:** 100 pax, Prasmanan, + Dekorasi meja
- **Expected Subtotal:** Rp 4.000.000 (100 × 40.000)
- **Expected Addon:** Rp 500.000
- **Expected Total:** Rp 4.500.000

### Test Case 3: Large Corporate Event

- **Input:** 300 pax, Luxury Catering, all addons
- **Expected Subtotal:** Rp 22.500.000 (300 × 75.000)
- **Expected Addon:** Rp 2.250.000 (500k + 1M + 750k)
- **Expected Total:** Rp 24.750.000

### Test Case 4: Snack Break Workshop

- **Input:** 50 pax, Snack & Coffee Break, + Sewa peralatan
- **Expected Subtotal:** Rp 750.000 (50 × 15.000)
- **Expected Addon:** Rp 750.000
- **Expected Total:** Rp 1.500.000

## ✅ Acceptance Criteria

Before moving to DAY 3, ensure:

- ✅ Calculator updates in real-time (no page refresh needed)
- ✅ All 6 package cards are visible and styled properly
- ✅ WhatsApp button sends correct pre-filled message
- ✅ Mobile view is responsive and usable
- ✅ Console shows no JavaScript errors
- ✅ All prices format correctly (Rp symbol + thousands separator)

## 🚀 Next Steps (DAY 3)

Once testing is complete:

1. Create `about.html` - company story, service area, team intro
2. Create `contact.html` - contact form with validation
3. Create `form.js` - form validation logic + WhatsApp integration
4. Update footer links across all pages

---

**Last Updated:** March 11, 2026  
**Status:** DAY 2 Complete ✅  
**Files:** menu.html, calculator.js, utils.js (updated)
