# 📅 Daily Checklist - 7 Day Execution

## DAY 1 (March 10) - Project Setup + Home Page

### Morning

- [ ] Create folder structure: `cici-catring/` with `assets/css`, `assets/js`, `assets/img`, `docs/`
- [ ] Download 8-10 food photos from Unsplash/Pexels
- [ ] Compress photos using TinyPNG (target < 200KB each)
- [ ] Save photos in `/assets/img/` with correct naming

### Afternoon

- [ ] Create `/index.html` - copy from main guide
- [ ] Create 5 CSS files in `/assets/css/`:
  - [ ] `base.css`
  - [ ] `components.css`
  - [ ] `layout.css`
  - [ ] `animations.css`
  - [ ] `responsive.css`
- [ ] Create 3 JS files in `/assets/js/`:
  - [ ] `utils.js`
  - [ ] `interactions.js`
  - [ ] `main.js`
- [ ] Copy all documentation files to `/docs/`

### Evening

- [ ] Start local server (VS Code Live Server or `python -m http.server`)
- [ ] Open `/index.html` in browser
- [ ] Verify:
  - [ ] Page loads without errors
  - [ ] Hero section visible with image
  - [ ] Features cards appear
  - [ ] Gallery images load
  - [ ] Testimonials display
  - [ ] Footer visible
  - [ ] Mobile responsive (F12 DevTools)

### End of Day 1 Goal

✅ Home page visually complete and responsive

---

## DAY 2 (March 11) - Menu Page + Calculator

### Morning

- [ ] Create `/menu.html` - page structure
- [ ] Sections:
  - [ ] Navbar + Hero intro
  - [ ] Package overview cards (5-6 items)
  - [ ] Price estimator section

### Afternoon

- [ ] Create `/assets/js/calculator.js` - estimator logic
  - [ ] Input: number of servings (slider 20-500)
  - [ ] Price per serving: Rp 50,000 (base estimate)
  - [ ] Output: total estimated price (rough)
  - [ ] Disclaimer: "Final quote via WhatsApp"

- [ ] Add calculator HTML to menu.html
- [ ] Style calculator with DaisyUI
- [ ] Test: 3 scenarios (20, 100, 500 servings)

### Evening

- [ ] Polish menu page styling
- [ ] Test responsive design (mobile/tablet/desktop)
- [ ] Test WhatsApp CTA (should pre-fill with estimator data)
- [ ] Verify all links work

### End of Day 2 Goal

✅ Menu page with functional calculator

---

## DAY 3 (March 12) - About + Contact Pages

### Morning

- [ ] Create `/about.html`
  - [ ] Company intro
  - [ ] Service area: Tangerang
  - [ ] Min order: 20 pcs
  - [ ] Team photo (optional)
  - [ ] Process steps (3-4 items)

### Afternoon

- [ ] Create `/contact.html`
  - [ ] Contact form (name, email, phone, event date, pax, message)
  - [ ] Form validation (JavaScript)
  - [ ] WhatsApp button
  - [ ] Contact info section

- [ ] Create `/assets/js/form.js`
  - [ ] Form validation
  - [ ] Build WhatsApp message from form data
  - [ ] Auto-fill: `https://wa.me/6282124590919?text=...`

### Evening

- [ ] Test form validation
  - [ ] Required fields check
  - [ ] Email format validation
  - [ ] Phone number validation
  - [ ] Error messages display
  - [ ] Success state
- [ ] Test WhatsApp message auto-fill
- [ ] Verify all pages accessible from navbar

### End of Day 3 Goal

✅ All 4 pages complete with working forms

---

## DAY 4 (March 13) - Responsive + Performance

### Task 1: Responsive Testing

- [ ] Test on mobile 320px
  - [ ] Navbar hamburger works
  - [ ] Text readable
  - [ ] Images not stretched
  - [ ] Buttons easy to tap
  - [ ] No horizontal scroll

- [ ] Test on tablet 768px
  - [ ] Navbar displays correctly
  - [ ] Grid layout 2 columns
  - [ ] Images proportional

- [ ] Test on desktop 1024px+
  - [ ] Full navbar
  - [ ] Grid layout 4 columns
  - [ ] Spacing balanced

### Task 2: Performance Optimization

- [ ] Check image sizes (< 200KB each)
- [ ] Enable lazy loading for images
- [ ] Minify CSS (optional - CDN handles)
- [ ] Minify JS (optional - vanilla JS is small)
- [ ] Check font-face loading (from Tailwind CDN)

### Task 3: Browser Compatibility

- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test in Edge

### Evening

- [ ] Run Lighthouse audit (F12 → Lighthouse tab)
  - [ ] Performance: target 80+
  - [ ] Accessibility: target 85+
  - [ ] Best Practices: target 85+
  - [ ] SEO: target 70+

### End of Day 4 Goal

✅ All pages responsive, Lighthouse 80+

---

## DAY 5 (March 14) - QA + Polish

### Morning: Functional Testing

- [ ] Test all CTA buttons (WhatsApp links)
  - [ ] Home: Hubungi via WhatsApp → opens WA correctly
  - [ ] Menu: Minta Penawaran → pre-fills estimator data
  - [ ] Contact: Submit form → pre-fills form data
  - [ ] Footer: Chat WhatsApp → correct number

- [ ] Test calculator
  - [ ] Slide 20 pcs → estimate displays
  - [ ] Slide 100 pcs → estimate updates
  - [ ] Slide 500 pcs → estimate calculates correctly

- [ ] Test forms
  - [ ] Empty submission → error message
  - [ ] Valid data → success state
  - [ ] Email format → validates

### Afternoon: Visual Polish

- [ ] Typo check (use spell-checker browser extension)
- [ ] Color consistency review
- [ ] Font hierarchy check
- [ ] Spacing review
- [ ] Hover effects smooth
- [ ] Animation smooth (no jank)

### Evening: Console Check

- [ ] Open DevTools (F12)
- [ ] Check Console tab
  - [ ] No JavaScript errors
  - [ ] No CSS warnings
  - [ ] Logs appear (✅ success messages)

### End of Day 5 Goal

✅ All features working, polished, no errors

---

## DAY 6 (March 15) - SEO + Deploy Setup

### Morning: SEO Optimization

- [ ] Update meta tags per page
  - [ ] `<title>` - unique per page
  - [ ] `<meta name="description">` - 150 chars
  - [ ] Open Graph tags (optional)
  - [ ] JSON-LD schema (optional)

- [ ] Submit sitemap request to Google (very optional for MVP)
- [ ] Create `robots.txt` (optional)

### Afternoon: Deploy Setup

- [ ] Create GitHub account (if don't have)
- [ ] Create GitHub repository
- [ ] Initialize Git locally:

  ```bash
  git init
  git add .
  git commit -m "Initial commit: Cici Catring MVP"
  git branch -M main
  git remote add origin https://github.com/YOUR-USERNAME/cici-catring.git
  git push -u origin main
  ```

- [ ] Prepare Netlify account
  - [ ] Sign up / log in to Netlify
  - [ ] Connect GitHub account
  - [ ] Authorize Netlify

### Evening: Final Checks

- [ ] All files committed
- [ ] No node_modules or build artifacts
- [ ] `.gitignore` has: `node_modules/`, `*.env`, `.DS_Store`
- [ ] README.md in root (copy from docs/)
- [ ] All pages tested locally one more time

### End of Day 6 Goal

✅ Code ready for deployment, GitHub repo set up

---

## DAY 7 (March 16) - DEPLOYMENT + GO LIVE 🚀

### Morning: Deploy to Netlify

1. **Connect Repository**
   - Log in to Netlify
   - Click "New site from Git"
   - Select GitHub
   - Choose `cici-catring` repository
   - Click "Deploy site"

2. **Configure (if needed)**
   - Build command: (leave empty - static site)
   - Publish directory: `.` (root)
   - Click Deploy

3. **Wait for Deploy**
   - Green checkmark = live! 🎉
   - NOTE: Netlify will give auto URL like `xxx.netlify.app`

### Midday: Test Live Site

- [ ] Open live URL in browser
- [ ] Test all pages load
- [ ] Test all CTA buttons work
- [ ] Test responsive on mobile (actual phone)
- [ ] Test WhatsApp messages send correctly

### Afternoon: Custom Domain (Optional)

- [ ] Buy domain (GoDaddy, Namecheap, etc.)
- [ ] In Netlify: Site settings → Domain management
- [ ] Add custom domain
- [ ] Update DNS (Netlify will show instructions)
- [ ] Wait 24-48 hours for DNS propagation

### Late Afternoon: WhatsApp Setup

- [ ] Install WhatsApp on phone (if not have)
- [ ] Make sure +62 821-2459-0919 is your number
- [ ] Set auto-reply message in WhatsApp:
  ```
  Thanks for contacting Cici Catring!
  We'll respond within 10 minutes. 🚀
  ```
- [ ] Test receiving a lead from website

### Evening: Post-Launch

- [ ] Monitor incoming leads via WhatsApp
- [ ] Respond to first 5 inquiries with template
- [ ] Note any issues or bugs
- [ ] Celebrate! 🎉

### End of Day 7 Goal

✅ LIVE ON INTERNET - www.cici-catring.com (or Netlify URL)

---

## Post-Launch Checklist (Week 2)

- [ ] Google Analytics setup (optional)
- [ ] Meta Pixel setup (optional)
- [ ] FAQ page creation
- [ ] Replace dummy photos with real catering photos
- [ ] Collect first customer reviews
- [ ] Monitor Lighthouse scores monthly

---

## Daily Standup Template

Use this each day:

```
DAY X (DATE)
✅ Completed:
- [ ] Task 1
- [ ] Task 2

⚠️ In Progress:
- [ ] Task 3

❌ Blockers:
- Issue here

📈 Next Day:
- Task A
- Task B
```

---

Good luck! 🚀
