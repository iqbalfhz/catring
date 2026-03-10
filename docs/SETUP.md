# ⚙️ Setup & Installation Guide

## Prerequisites

- Text editor: VS Code (recommended), Sublime Text, Atom, etc.
- Browser: Latest Chrome, Firefox, Safari, or Edge
- Internet: For CDN resources (Tailwind, DaisyUI)
- Optional: GitHub account (for deployment)

## Step 1: Project Folder Setup

```bash
# Create main project folder
mkdir cici-catring
cd cici-catring

# Create subfolders
mkdir -p docs assets/css assets/js assets/img
```

## Step 2: Download Photos

Use **Unsplash** or **Pexels** (free, high quality):

### Photos Needed

| File               | Search Term         | Size     | Quality |
| ------------------ | ------------------- | -------- | ------- |
| `hero-food.jpg`    | "catering food"     | 1200x600 | High    |
| `gallery-01.jpg`   | "nasi kuning"       | 800x600  | High    |
| `gallery-02.jpg`   | "prasmanan"         | 800x600  | High    |
| `gallery-03.jpg`   | "dessert platter"   | 800x600  | High    |
| `gallery-04.jpg`   | "team event food"   | 800x600  | High    |
| `gallery-05.jpg`   | "catering spread"   | 800x600  | High    |
| `gallery-06.jpg`   | "food plating"      | 800x600  | High    |
| `menu-basic.jpg`   | "economy catering"  | 600x600  | High    |
| `menu-mid.jpg`     | "standard catering" | 600x600  | High    |
| `menu-premium.jpg` | "luxury catering"   | 600x600  | High    |

### Compression (Important!)

Use **TinyPNG** (tinypng.com) to compress images:

- Drag & drop image
- Download compressed version
- Target: < 200KB per image

## Step 3: Create HTML Files

Create these files in root:

- `/index.html` - Home page
- `/about.html` - About page
- `/menu.html` - Menu + calculator
- `/contact.html` - Contact form

Copy code from main guide.

## Step 4: Create CSS Files

Create in `/assets/css/`:

- `base.css`
- `components.css`
- `layout.css`
- `animations.css`
- `responsive.css`

Copy code from CSS-GUIDE.md

## Step 5: Create JS Files

Create in `/assets/js/`:

- `main.js`
- `utils.js`
- `interactions.js`

Copy code from JS-GUIDE.md

## Step 6: Test Locally

### Option A: VS Code Live Server

1. Install "Live Server" extension
2. Right-click `index.html` → "Open with Live Server"
3. Browser opens auto-refresh on save

### Option B: Python (Simple HTTP)

```bash
# Python 3.x
python -m http.server 8000

# Then visit: http://localhost:8000
```

### Option C: Node.js (Node http-server)

```bash
npm install -g http-server
http-server

# Then visit: http://localhost:8080
```

## Step 7: Verify Setup

- [ ] All files created
- [ ] Photos in `/assets/img/` (compressed)
- [ ] Local server running
- [ ] Can see home page in browser
- [ ] Mobile responsive works (test with F12 DevTools)

## Directory Check

```
cici-catring/
├── docs/                     ← Documentation
├── index.html                ← Check
├── about.html
├── menu.html
├── contact.html
├── assets/
│   ├── css/
│   │   ├── base.css          ← Check
│   │   ├── components.css
│   │   ├── layout.css
│   │   ├── animations.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── main.js           ← Check
│   │   ├── utils.js
│   │   └── interactions.js
│   └── img/
│       ├── hero-food.jpg      ← Check
│       ├── gallery-01.jpg ... 06.jpg
│       └── menu-*.jpg
```

## Troubleshooting

**Q: "Photos not loading"**
A: Check file names match exactly in HTML. Use relative paths: `assets/img/photo.jpg`

**Q: "Styling looks broken"**
A: Clear browser cache (Ctrl+Shift+Delete) or use Incognito mode.

**Q: "JavaScript console errors"**
A: Check DevTools (F12 → Console tab). Common: typos in file paths.

**Q: "Local server won't start"**
A: Try different port: `python -m http.server 8001` or use VS Code Live Server.

## Next Steps

See `DAILY-CHECKLIST.md` for day-by-day tasks!
