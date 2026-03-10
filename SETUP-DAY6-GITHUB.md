# 🚀 DAY 6: GitHub Setup & Deployment Guide

## 📋 Overview

**Objective:** Set up GitHub repository and prepare for deployment to Netlify/Vercel.

**What We'll Do:**

1. Create GitHub account (if needed)
2. Initialize Git repository locally
3. Create first commit with all project files
4. Push to GitHub
5. Set up Netlify/Vercel deployment
6. Configure custom domain (optional)
7. Set up auto-deployment on push

**Time Estimate:** 1-2 hours

---

## ✅ STEP 1: Create GitHub Account (if needed)

**If you already have GitHub, skip to STEP 2**

### Create Free Account

1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Enter:
   - Email: your email
   - Password: strong password
   - Username: `cici-catring` (or similar)
4. Complete email verification
5. You're ready!

---

## 🔧 STEP 2: Initialize Local Git Repository

### Open Terminal in VS Code

```powershell
# Navigate to project directory
cd c:\Users\LOQ\Desktop\catring

# Check Git is installed
git --version

# Initialize Git repository
git init

# Configure Git (use your GitHub details)
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: Cici Catring website v1.0

- 4 HTML pages (home, menu, about, contact)
- Responsive design with DaisyUI
- Price calculator with real-time updates
- Contact form with WhatsApp integration
- SEO optimization (meta tags, sitemap, JSON-LD)
- Mobile-first responsive design"

# Verify commit
git log
```

---

## 📤 STEP 3: Create GitHub Repository

### Using GitHub Web Interface (Recommended)

1. **Go to [github.com/new](https://github.com/new)**

2. **Fill in Repository Details:**
   - Repository name: `cici-catring`
   - Description: "Cici Catring company website - catering service in Tangerang"
   - Visibility: `Public` (so it's visible, helps with SEO)
   - Add README: No (we'll use the local one)
   - Add .gitignore: Yes, select `Node` (already have it locally)
   - License: MIT (optional)

3. **Click "Create repository"**

4. **Copy the repository URL** (looks like: `https://github.com/YOUR-USERNAME/cici-catring.git`)

### Add Remote and Push

```powershell
# Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/cici-catring.git

# Rename branch from master to main (GitHub standard)
git branch -M main

# Push code to GitHub
git push -u origin main

# Verify push
git remote -v
```

**Expected Output:**

```
origin  https://github.com/YOUR-USERNAME/cici-catring.git (fetch)
origin  https://github.com/YOUR-USERNAME/cici-catring.git (push)
```

---

## 🌐 STEP 4: Deploy to Netlify (Recommended for Static Sites)

### Why Netlify?

- ✅ Free hosting
- ✅ Auto-deploys on GitHub push
- ✅ Custom domain support
- ✅ HTTPS automatic
- ✅ No build process needed
- ✅ Easy rollback to previous versions

### Deploy Now

**Option A: Connect GitHub (Automatic Deployments)**

1. **Go to [netlify.com](https://netlify.com)**
2. **Click "Sign up"** (use GitHub account to sign up)
3. **Authorize Netlify** to access your GitHub account
4. **Click "New site from Git"**
5. **Select:**
   - Git provider: `GitHub`
   - Repository: `cici-catring`
   - Branch: `main`
6. **Build settings:**
   - Base directory: (leave empty)
   - Build command: (leave empty - static site)
   - Publish directory: `.` (root directory)
7. **Click "Deploy"**
8. **Wait for deployment** (~1-2 minutes)

**Your site is now live at:** `https://[random-name].netlify.app`

---

### Option B: Drag & Drop (One-Time Deploy)

If you don't want to connect GitHub:

1. Go to [netlify.com](https://netlify.com)
2. **Drag and drop your project folder** onto the screen
3. Site deploys immediately
4. (Note: Won't auto-update when you push to GitHub)

---

## 🔗 STEP 5: Custom Domain (Optional)

### Use Custom Domain Instead of netlify.app

**If you have a domain (e.g., cici-catring.com):**

1. **In Netlify Dashboard:**
   - Click your site
   - Go to "Site settings" → "Domain management"
   - Click "Add custom domain"
   - Enter: `cici-catring.com`
   - Click "Verify"

2. **Update Domain DNS:**
   - Log into your domain registrar (GoDaddy, Niagahoster, etc.)
   - Add these DNS records:
     - `CNAME: www` → Points to your netlify.app URL
     - `A: @` → Points to Netlify's IP

3. **Netlify auto-creates SSL certificate** (HTTPS)

4. **Wait 15-30 minutes** for DNS to propagate

---

## 🚀 STEP 6: Automatic Deployments

### Every Push to GitHub = Auto-Deploy

1. **Push changes to GitHub:**

```powershell
# Edit a file, then:
git add .
git commit -m "Fix: calculator calculation"
git push
```

2. **Netlify automatically deploys** within 1-2 minutes

3. **Check deployment status:**
   - Go to Netlify Dashboard
   - Click your site
   - Look at "Deployments" tab
   - Green checkmark = ✅ Live

---

## 🧪 STEP 7: Verify Deployment

### Test Your Live Site

1. **Visit your Netlify URL:**
   - `https://[site-name].netlify.app/`

2. **Test all pages work:**
   - [ ] Home page loads
   - [ ] Menu page loads
   - [ ] About page loads
   - [ ] Contact page loads

3. **Test functionality:**
   - [ ] Calculator works (menu page)
   - [ ] Form validation works (contact page)
   - [ ] WhatsApp links work
   - [ ] Navigation links work

4. **Test mobile responsiveness:**
   - [ ] Open on phone/mobile device
   - [ ] Check layout is responsive

5. **Run Lighthouse audit on live site:**
   - Open Chrome DevTools (F12)
   - Run Lighthouse
   - Scores should be 85+ (same as local)

---

## 📝 Add GitHub Actions (Optional - Advanced)

### Auto-Deploy with Every Push

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2

      - name: Deploy to Netlify
        uses: nated0g/nf-actions-deploy@v1
        with:
          deploy-key: ${{ secrets.NETLIFY_DEPLOY_KEY }}
          production-deploy: true
          functions-dir: functions
```

**Note:** Not needed for static sites - Netlify handles this automatically.

---

## 🔐 Security Checklist

- [ ] `.gitignore` is in place (no secrets pushed)
- [ ] Email & phone numbers in contact.html are correct
- [ ] WhatsApp number (+62 821-2459-0919) is correct
- [ ] No API keys or credentials in code
- [ ] HTTPS is enabled (Netlify does this automatically)
- [ ] Robots.txt and sitemap.xml are in place

---

## 📊 Post-Deployment Checklist

- [ ] Site loads on Netlify URL
- [ ] All pages accessible
- [ ] No 404 errors
- [ ] Mobile responsive
- [ ] Calculator functional
- [ ] Form validation works
- [ ] WhatsApp integration works
- [ ] SEO meta tags present (check page source)
- [ ] Lighthouse scores 85+
- [ ] Custom domain working (if using one)

---

## 🔄 GitHub Workflow for Updates

**Every time you make changes:**

```powershell
# 1. Make changes to files in VS Code

# 2. Check what changed
git status

# 3. Stage changes
git add .

# 4. Commit with message
git commit -m "Feature: add testimonials section"

# 5. Push to GitHub
git push

# 6. Netlify automatically deploys
# (Check Netlify dashboard to confirm)

# 7. Visit your site URL to verify changes
```

---

## 🆘 Troubleshooting Deployment

### Issue: Site shows "Page Not Found"

**Cause:** Wrong folder structure in Netlify settings

**Fix:**

1. Go to Netlify → Site settings → Build & deploy
2. Set "Publish directory" to `.` (current folder)
3. Redeploy

---

### Issue: Styles don't load on Netlify

**Cause:** CSS CDN issues or path problems

**Fix:**

1. Hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
2. Clear browser cache
3. Check that CSS files are in `/assets/css/` folder
4. Verify DaisyUI and Tailwind CDN links are correct

---

### Issue: Calculator doesn't work on Netlify

**Cause:** JavaScript not loading or DaisyUI issues

**Fix:**

1. Open DevTools (F12) → Console tab
2. Look for JavaScript errors
3. Check that all script tags point to correct files
4. Verify calculator.js loads (Network tab → JS)

---

### Issue: WhatsApp links don't work

**Cause:** Encoding issues or wrong number

**Fix:**

1. Check WhatsApp number is correct: +62 821-2459-0919
2. Test link manually: `https://wa.me/6282124590919`
3. Replace `0821` with `+6282` (format for WhatsApp)

---

## 📚 Recommended Next Steps (After Deployment)

1. **Google Search Console** (free SEO tool):
   - Add your site
   - Submit sitemap.xml
   - Monitor search performance

2. **Google Analytics** (free analytics):
   - Add tracking code to pages
   - Monitor visitor behavior
   - Track conversions

3. **Monitor & Updates:**
   - Check site weekly
   - Update content as needed
   - Add new packages/menu items
   - Respond to form submissions

4. **Backup:**
   - Keep GitHub as backup
   - Regular commits help track history

---

## ✅ Sign-Off Criteria (Before DAY 7)

- ✅ GitHub repository created and all files pushed
- ✅ Site deployed on Netlify (or Vercel)
- ✅ All pages accessible and functional
- ✅ Mobile responsive on live site
- ✅ No console errors on live site
- ✅ HTTPS enabled (automatic)
- ✅ Custom domain pointing to live site (optional)
- ✅ Auto-deployments working on push

---

**Last Updated:** March 10, 2026  
**Estimated Time:** 1-2 hours  
**Next Phase:** DAY 7 (Launch & Monitoring)
