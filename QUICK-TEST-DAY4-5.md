# 🚀 Quick Start Testing - DAY 4-5

## ⚡ 5-Minute Quick Test (Do This First!)

### 1. Start Local Server

```powershell
# In VS Code terminal, navigate to project:
cd c:\Users\LOQ\Desktop\catring

# Option A: Use VS Code Live Server (Recommended)
# Right-click any HTML file → "Open with Live Server"

# Option B: Python HTTP Server
python -m http.server 8000
# Then open: http://localhost:8000
```

### 2. Quick Visual Check (5 minutes)

```
1. Open index.html in Chrome
2. Press F12 (DevTools)
3. Press Ctrl+Shift+M (Toggle device toolbar)
4. Set to iPhone SE (375px)
5. Reload page
6. Does it look good?
   - Yes? ✅ Continue to next page
   - No? ⚠️ Note the issue, continue for now
7. Repeat for: menu.html, about.html, contact.html
```

### 3. Quick Functionality Check (5 minutes)

```
1. Open menu.html at 375px
2. Move calculator slider → does price update?
   - Yes? ✅ Calculator works
3. Open contact.html at 375px
4. Try to submit empty form
   - Do error messages show? → Form validation works ✅
5. Fill in valid data, click "Kirim via WhatsApp"
   - Does WhatsApp open with pre-filled message? → ✅ Works
```

---

## 📊 Full Lighthouse Audit (15 minutes per page)

### Run Lighthouse

```
1. Open index.html in Chrome
2. Press F12 (DevTools)
3. Click "Lighthouse" tab (right side)
4. Click "Analyze page load"
5. Wait 30 seconds for report
6. Check scores:
   - Performance: __ / 100
   - Accessibility: __ / 100
   - Best Practices: __ / 100
   - SEO: __ / 100
```

### Record Results

**index.html Lighthouse Scores:**

- Mobile - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **
- Desktop - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **

**menu.html Lighthouse Scores:**

- Mobile - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **
- Desktop - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **

**about.html Lighthouse Scores:**

- Mobile - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **
- Desktop - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **

**contact.html Lighthouse Scores:**

- Mobile - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **
- Desktop - Performance: ** | Accessibility: ** | Best Practices: ** | SEO: **

---

## 🔍 Responsive Breakpoint Testing (30 minutes)

### Use DevTools Device Emulation

```
Press F12 → Click Ctrl+Shift+M (Toggle device toolbar)
```

### Test These Viewport Widths

For **EACH** page (index, menu, about, contact):

1. **320px (Mobile XS)**
   - [ ] No horizontal scroll
   - [ ] Text readable
   - [ ] Images responsive
   - [ ] Buttons tappable

2. **375px (Mobile)**
   - [ ] Same checks as 320px
   - [ ] Menu works
   - [ ] Forms visible

3. **768px (Tablet)**
   - [ ] Layout changes to multi-column
   - [ ] Cards show 2-3 across
   - [ ] Spacing good

4. **1024px (Laptop)**
   - [ ] Desktop layout
   - [ ] Cards show proper grid
   - [ ] Content centered well

5. **1440px (Full HD)**
   - [ ] Content not stretched thin
   - [ ] Margins balanced

---

## 🌐 Quick Cross-Browser Check (20 minutes)

### Test in Multiple Browsers

**Open each page in:**

1. ✅ Chrome (you're probably using this)
2. Firefox (download if not installed)
3. Safari (Mac only, or check on iPhone)

**Quick Checklist Per Browser:**

- [ ] Page loads without errors
- [ ] Colors look right
- [ ] Fonts render properly
- [ ] Layout not broken
- [ ] Calculator works (if menu page)
- [ ] Form works (if contact page)

---

## 🧪 Test Calculator Specific (5 minutes)

**On menu.html:**

1. Drag slider to different values
2. Check calculations:
   - 50 pax × Rp 40.000 = Rp 2.000.000 ✅
   - 100 pax × Rp 40.000 = Rp 4.000.000 ✅
   - Select "Nasi Kotak" (Rp 25.000) → recalculates
   - Check "Dekorasi" → adds Rp 500.000
3. Click WhatsApp button → message pre-fills with data

---

## 🧪 Test Form Validation (5 minutes)

**On contact.html:**

1. **Try empty submit**
   - [ ] See red borders on fields
   - [ ] Error messages appear

2. **Fill invalid email** (e.g., "notanemail")
   - [ ] Click outside field
   - [ ] Error shows "Format email tidak valid"
   - [ ] Fix to "test@email.com"
   - [ ] Error disappears

3. **Fill phone** "123"
   - [ ] Error shows and fixes when corrected

4. **Fill complete valid form**
   - Name: "Test User"
   - Email: "test@email.com"
   - Phone: "081234567890"
   - Date: Pick date 5+ days from now
   - Pax: "50"
   - [ ] Click "Kirim via WhatsApp"
   - [ ] WhatsApp opens with pre-filled message

---

## 🎯 Common Issues Checklist

If you find issues, check these:

**Issue: Lighthouse Performance score low (< 85)**

- Solution: Compress images using TinyPNG when you add real images

**Issue: Mobile layout broken at 320px**

- Check: Add `overflow: hidden` to body in base.css if needed

**Issue: Calculator not updating**

- Check: Browser console (F12) for JavaScript errors
- Check: calculator.js loaded in Network tab

**Issue: Form not validating**

- Check: Browser console for errors
- Check: form.js loaded properly

**Issue: Date picker won't let me select near future**

- Expected: Minimum H+2 is enforced. Try date 3+ days from now.

**Issue: WhatsApp message looks weird**

- Expected: URL encoding (%XX) is normal. Actual WhatsApp will display correctly.

---

## 📋 Daily Progress Log Template

**DAY 4 Morning:**

```
Testing started: [time]
Pages tested: [list]
Lighthouse completed: [Y/N]
Issues found: [count]
```

**DAY 4 Afternoon:**

```
Performance fixes applied: [list]
Cross-browser testing: [status]
Issues remaining: [count]
```

**DAY 5 Morning:**

```
Final Lighthouse audit: [Y/N]
All scores above 85: [Y/N]
Issues fixed: [count]
Ready for DAY 6: [Y/N]
```

---

## ✅ Sign-Off Checklist (Before DAY 6)

- [ ] All 4 pages render at 320px, 768px, 1024px, 1440px
- [ ] No horizontal scrolling at any breakpoint
- [ ] Lighthouse Mobile: 85+ on all 4 metrics, average 90+
- [ ] Lighthouse Desktop: 85+ on all 4 metrics, average 90+
- [ ] Calculator: Functional and accurate ✅
- [ ] Form: Validates correctly ✅
- [ ] WhatsApp: Pre-fills messages correctly ✅
- [ ] Browser: No errors in Chrome, Firefox, Safari
- [ ] Ready to proceed to DAY 6 ✅

---

## 🎓 Learning Tips

**Understanding Breakpoints:**

- DaisyUI uses Tailwind breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Our CSS uses 640px and 1024px - test around these numbers

**Understanding Lighthouse:**

- Performance = how fast the page loads
- Accessibility = can everyone use it? (contrast, alt text, labels)
- Best Practices = standard web development rules
- SEO = can search engines find it?

**Tips for Testing:**

1. Always start in Chrome (most common)
2. Test mobile FIRST (that's what most users will use)
3. Check console for errors (F12 → Console tab)
4. Test on actual mobile device if possible
5. Don't worry about tiny pixel misalignments (browsers vary)

---

**Last Updated:** March 10, 2026  
**Estimated Time to Complete:** 2 days (4-8 hours testing)  
**Next Phase:** DAY 6 (SEO & GitHub)
