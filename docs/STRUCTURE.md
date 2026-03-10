# 📁 Project Structure Explained

## Root Files

```
cici-catring/
├── index.html              # Home page - hero, features, gallery
├── about.html              # About page - company info (DAY 3)
├── menu.html               # Menu page - packages + calculator (DAY 2)
├── contact.html            # Contact page - form + WhatsApp (DAY 3)
└── docs/                   # ← Documentation (this folder)
```

## Assets Folder

```
assets/
├── css/                    # Stylesheets (modular)
│   ├── base.css           # Variables, reset, global styles
│   ├── components.css     # Buttons, cards, utilities
│   ├── layout.css         # Navbar, hero, sections
│   ├── animations.css     # Keyframes, transitions
│   └── responsive.css     # Media queries, breakpoints
│
├── js/                    # JavaScript modules (ES6)
│   ├── main.js            # Entry point, initialization
│   ├── utils.js           # Helper functions, logging
│   └── interactions.js    # Events, smooth scroll, lazy load
│
└── img/                   # Images (compressed < 200KB each)
    ├── hero-food.jpg      # Hero section background
    ├── gallery-01.jpg     # Gallery item 1
    ├── gallery-02.jpg     # Gallery item 2
    ├── gallery-03.jpg     # Gallery item 3
    ├── gallery-04.jpg     # Gallery item 4
    ├── gallery-05.jpg     # Gallery item 5
    ├── gallery-06.jpg     # Gallery item 6
    ├── menu-basic.jpg     # Budget package visual
    ├── menu-mid.jpg       # Standard package visual
    └── menu-premium.jpg   # Luxury package visual
```

## CSS Architecture

### Separation of Concerns

**base.css**

- CSS variables (colors, spacing)
- Reset & normalization
- Global styles
- Font imports

**components.css**

- `.btn` - button styles
- `.card` - card component
- `.navbar` - navigation bar
- `.form-group` - form elements
- Hover/focus states

**layout.css**

- Sections (hero, features, gallery, testimonials, footer)
- Grid & flexbox layouts
- Spacing & padding
- Component arrangement

**animations.css**

- `@keyframes` definitions
- `.transition-*` classes
- Fade, slide, scale animations
- Timing functions

**responsive.css**

- Media queries
- Breakpoints: 480px, 768px, 1024px
- Mobile-first adjustments
- Desktop enhancements

### CSS Cascade

1. Base (variables, reset)
2. Components (individual elements)
3. Layout (sections, grids)
4. Animations (transitions, keyframes)
5. Responsive (media queries)

## JavaScript Architecture

### Module System (ES6)

**main.js** (Entry point)

```
- Import utilities & interactions
- Initialize app on DOM load
- Coordinate all features
- Handle errors gracefully
```

**utils.js** (Helpers)

```
- getElement(selector)
- getElements(selector)
- logSuccess(message)
- logError(message)
- localStorage functions
```

**interactions.js** (Events)

```
- initSmoothScroll()
- initMobileMenu()
- initLazyLoading()
- initScrollToTop()
```

### Module Dependencies

```
main.js
├── imports from utils.js
│   ├── logSuccess()
│   ├── logError()
│   └── getElement()
│
└── imports from interactions.js
    ├── initSmoothScroll()
    ├── initMobileMenu()
    ├── initLazyLoading()
    └── initScrollToTop()
```

## File Sizes (Target)

| File                | Size       | Target                  |
| ------------------- | ---------- | ----------------------- |
| index.html          | Variable   | < 50KB                  |
| CSS (all 5 files)   | Combined   | < 100KB                 |
| JS (all 3 files)    | Combined   | < 50KB                  |
| Images (8-10 items) | Each       | < 200KB                 |
| Total               | Whole site | < 2MB (gzipped < 500KB) |

## Linking Resources

### In HTML `<head>`

```html
<!-- External CDN -->
<script src="https://cdn.tailwindcss.com"></script>
<link
  href="https://cdn.jsdelivr.net/npm/daisyui@3.9.4/dist/full.css"
  rel="stylesheet"
/>

<!-- Local CSS (order matters!) -->
<link rel="stylesheet" href="assets/css/base.css" />
<link rel="stylesheet" href="assets/css/components.css" />
<link rel="stylesheet" href="assets/css/layout.css" />
<link rel="stylesheet" href="assets/css/animations.css" />
<link rel="stylesheet" href="assets/css/responsive.css" />
```

### At HTML `</body>`

```html
<!-- Local JS module -->
<script type="module" src="assets/js/main.js"></script>
```

## Image Naming Convention

### Pattern

`{category}-{descriptor}-{number}.{ext}`

### Examples

- Hero: `hero-food.jpg` (singular, no number)
- Gallery: `gallery-01.jpg`, `gallery-02.jpg` (numbered 01-99)
- Menu: `menu-basic.jpg`, `menu-mid.jpg`, `menu-premium.jpg`
- Icons: `icon-phone.svg`, `icon-clock.svg`

## Configuration Files (Future)

These aren't needed for MVP but good to know:

```
Optional additions (Week 2+):
├── .gitignore            # Git ignore rules
├── package.json          # Node dependencies (if added)
├── .env                  # Environment variables
├── robots.txt            # SEO crawler rules
└── sitemap.xml           # URL sitemap
```

## Scalability Notes

This structure supports growth:

- Add more pages easily (copy HTML template)
- Add CSS for new components to `components.css`
- Add JS functions to `utils.js`
- Keep modular approach for maintainability

---

Next: See `CSS-GUIDE.md` for styling details
