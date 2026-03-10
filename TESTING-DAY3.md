# 🧪 Testing Guide - DAY 3 About & Contact Pages

## ✅ What We Built Today

### 1. about.html

- ✅ Company story section with statistics
- ✅ Service area & policies (Tangerang, min 20 pcs, H-2)
- ✅ 4-step ordering process visualization
- ✅ Company values/commitments section
- ✅ Dual CTA (Menu page + WhatsApp)
- ✅ Responsive design with image placeholders

### 2. contact.html

- ✅ Contact information cards (WhatsApp, location, hours)
- ✅ Complete contact form with 7 fields
- ✅ Real-time validation on blur
- ✅ Error state management
- ✅ FAQ accordion section
- ✅ WhatsApp integration on form submit

### 3. form.js

- ✅ Comprehensive validation logic
- ✅ Email format validation (regex)
- ✅ Phone number validation (Indonesian format)
- ✅ Event date validation (minimum H+2)
- ✅ Pax validation (minimum 20)
- ✅ WhatsApp message builder with formatted data
- ✅ Real-time field validation on blur
- ✅ Auto-set minimum date picker

## 🧪 Testing Checklist - About Page

### Visual & Content

1. **Open about.html in browser**

   ```
   Right-click about.html → Open with Live Server
   OR
   Double-click about.html
   ```

2. **Test Sections Display**
   - [ ] Hero section loads with company tagline
   - [ ] Story section shows image + text side-by-side
   - [ ] Statistics cards display (500+ clients, 1000+ events, 5+ years)
   - [ ] Service area cards show location, min order, booking time
   - [ ] 4-step process circles numbered 1-4
   - [ ] Values section shows 4 commitments with icons
   - [ ] CTA buttons visible and styled

3. **Test Navigation**
   - [ ] Navbar shows "Tentang" as active
   - [ ] Click "Home" → goes to index.html
   - [ ] Click "Menu" → goes to menu.html
   - [ ] Click "Kontak" → goes to contact.html
   - [ ] Mobile hamburger menu works

4. **Test CTAs**
   - [ ] "Lihat Menu & Estimasi Harga" → goes to menu.html
   - [ ] "Chat via WhatsApp" → opens WhatsApp with pre-filled message
   - [ ] WhatsApp number correct: +62 821-2459-0919

### Responsive Design

5. **Mobile View (320px - 640px)**
   - [ ] Press F12 → Toggle device toolbar
   - [ ] Story section: image stacks above text (1 column)
   - [ ] Service area cards stack vertically (1 column)
   - [ ] Process steps stack vertically (1 column)
   - [ ] Values section stacks vertically
   - [ ] All text readable, images not stretched

6. **Tablet View (768px - 1024px)**
   - [ ] Service area shows 3 cards side-by-side
   - [ ] Process steps show 4 cards in 2 rows (2×2)
   - [ ] Values section shows 2 columns

7. **Desktop View (1024px+)**
   - [ ] Story section: image left, text right (2 columns)
   - [ ] Service area: 3 cards in 1 row
   - [ ] Process steps: 4 cards in 1 row
   - [ ] Values section: 2 columns with aligned items

## 🧪 Testing Checklist - Contact Page

### Form Display

8. **Open contact.html in browser**
   - [ ] Hero section loads
   - [ ] Contact info cards display (WhatsApp, Location, Hours)
   - [ ] Form renders with all 7 fields
   - [ ] FAQ accordion displays (4 questions)

### Form Validation (Invalid Inputs)

9. **Test Empty Form Submit**
   - [ ] Leave all fields empty
   - [ ] Click "Kirim via WhatsApp"
   - [ ] Error messages appear for required fields (name, email, phone, date, pax)
   - [ ] Fields highlighted with red border
   - [ ] Warning alert shows: "Mohon perbaiki X field yang belum valid"

10. **Test Invalid Email**
    - [ ] Enter name: "John Doe"
    - [ ] Enter email: "notanemail"
    - [ ] Click outside field (blur)
    - [ ] Error message shows: "Format email tidak valid"
    - [ ] Fix to: "john@email.com"
    - [ ] Error disappears

11. **Test Invalid Phone**
    - [ ] Enter phone: "123" (too short)
    - [ ] Click outside field
    - [ ] Error shows: "Nomor tidak valid (contoh: 08123456789)"
    - [ ] Fix to: "081234567890"
    - [ ] Error disappears

12. **Test Invalid Date**
    - [ ] Try selecting today's date
    - [ ] Should be disabled (minimum H+2)
    - [ ] Select date 1 day from now
    - [ ] Error shows: "Pemesanan minimal H-2"
    - [ ] Select date 3+ days from now
    - [ ] Error disappears

13. **Test Invalid Pax**
    - [ ] Enter pax: "10" (below minimum)
    - [ ] Click outside field
    - [ ] Error shows: "Minimum order 20 porsi"
    - [ ] Fix to: "50"
    - [ ] Error disappears

### Form Validation (Valid Inputs)

14. **Test Complete Valid Form**
    - [ ] Name: "Budi Santoso"
    - [ ] Email: "budi@email.com"
    - [ ] Phone: "081234567890"
    - [ ] Event Date: 5 days from now
    - [ ] Pax: "100"
    - [ ] Package: "Prasmanan"
    - [ ] Message: "Untuk acara ulang tahun perusahaan"
    - [ ] Click "Kirim via WhatsApp"
    - [ ] Success alert shows
    - [ ] WhatsApp opens in new tab
    - [ ] Message pre-filled with ALL form data:
      - Name, email, phone
      - Formatted event date (e.g., "15 Maret 2026")
      - Number of pax
      - Selected package
      - Detail message

15. **Test Form Reset**
    - [ ] Fill all fields
    - [ ] Click "Reset Form" button
    - [ ] All fields cleared
    - [ ] No error messages showing
    - [ ] Form back to initial state

### WhatsApp Message Format

16. **Verify WhatsApp Message Structure**
    - [ ] Message starts with: "Halo Cici Catring, saya ingin memesan catering:"
    - [ ] Contains section: "DETAIL PEMESANAN" with separator
    - [ ] Shows all form fields with icons (👤 📧 📱 📅 👥 📦)
    - [ ] Date formatted in Indonesian (e.g., "15 Maret 2026")
    - [ ] If message field filled, shows under "DETAIL ACARA:"
    - [ ] Ends with: "Mohon informasi penawaran detail..."
    - [ ] WhatsApp number: +62 821-2459-0919

### FAQ Section

17. **Test FAQ Accordion**
    - [ ] First question expanded by default
    - [ ] Click second question → first collapses, second expands
    - [ ] Click third question → second collapses, third expands
    - [ ] All 4 questions functional
    - [ ] Content readable and helpful

### Responsive Design - Contact Page

18. **Mobile View**
    - [ ] Contact info cards stack vertically (1 column)
    - [ ] Form fields take full width
    - [ ] Submit/Reset buttons stack vertically
    - [ ] FAQ accordion works smoothly

19. **Desktop View**
    - [ ] Contact info cards show 3 in a row
    - [ ] Form centered with max-width
    - [ ] Submit/Reset buttons side-by-side

## 🐛 Common Issues & Fixes

### Issue 1: Date picker allows past dates

**Symptoms:** Can select yesterday or today
**Fix:** Check browser console. form.js should set `min` attribute on event-date field to H+2.

### Issue 2: Form submits without validation

**Symptoms:** WhatsApp opens even with invalid data
**Fix:** Ensure form.js is loaded. Check `<script type="module" src="assets/js/form.js"></script>` in contact.html.

### Issue 3: Error messages don't disappear

**Symptoms:** Red border stays after fixing field
**Fix:** Ensure blur event listeners are attached. Check browser console for JavaScript errors.

### Issue 4: WhatsApp message is garbled

**Symptoms:** Special characters show as %XX codes
**Fix:** This is normal URL encoding. WhatsApp will decode it correctly. Test by actually sending the message.

### Issue 5: Real-time validation too aggressive

**Symptoms:** Error shows while still typing
**Fix:** Validation only triggers on blur (click outside field), not on input. This is intended behavior.

## 📊 Sample Test Cases

### Test Case 1: Wedding Event

- **Name:** Rina Wijaya
- **Email:** rina.wijaya@gmail.com
- **Phone:** 081298765432
- **Event Date:** March 20, 2026
- **Pax:** 200
- **Package:** Prasmanan
- **Message:** "Acara pernikahan outdoor, butuh tenda dan meja. Apakah tersedia?"

**Expected Result:**

- Form valid
- WhatsApp message includes all details
- Date shows: "20 Maret 2026"
- Message includes custom text

### Test Case 2: Corporate Meeting

- **Name:** PT Maju Jaya
- **Email:** admin@majujaya.co.id
- **Phone:** +6281312345678
- **Event Date:** March 15, 2026
- **Pax:** 50
- **Package:** Snack & Coffee Break
- **Message:** (empty)

**Expected Result:**

- Form valid despite empty message
- WhatsApp message formatted correctly
- Phone number accepts +62 format

### Test Case 3: Birthday Party (Below Minimum)

- **Name:** Sarah
- **Email:** sarah@email.com
- **Phone:** 0812555666
- **Event Date:** March 18, 2026
- **Pax:** 15 (INVALID)
- **Package:** Nasi Kotak
- **Message:** "Ulang tahun anak"

**Expected Result:**

- Form validation FAILS
- Error shows: "Minimum order 20 porsi"
- Submit blocked until fixed to 20+

## ✅ Acceptance Criteria

Before moving to DAY 4, ensure:

- ✅ Both pages (about.html, contact.html) render correctly
- ✅ All navigation links work across all 4 pages
- ✅ Contact form validates all required fields
- ✅ Real-time validation works on blur
- ✅ WhatsApp message pre-fills with correct format
- ✅ Date picker blocks dates before H+2
- ✅ FAQ accordion works smoothly
- ✅ Mobile responsive on all pages
- ✅ Console shows no JavaScript errors

## 🚀 Next Steps (DAY 4-5)

Once testing is complete:

1. Full responsive testing across all 4 pages (320px to 1920px)
2. Performance optimization (image loading, lazy load)
3. Cross-browser testing (Chrome, Firefox, Safari, Edge)
4. Lighthouse audit for performance, accessibility, SEO
5. Fix any issues found during comprehensive testing

---

**Last Updated:** March 12, 2026  
**Status:** DAY 3 Complete ✅  
**Files:** about.html, contact.html, form.js  
**Total Pages:** 4 (index, menu, about, contact)
