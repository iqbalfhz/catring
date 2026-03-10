# 🎨 CSS Guide - Modular System

## Overview

CSS is split into 5 files **in order of cascade**:

1. **base.css** - Variables, reset
2. **components.css** - Elements (buttons, cards)
3. **layout.css** - Sections, grids
4. **animations.css** - Keyframes, transitions
5. **responsive.css** - Media queries

## Variables (`base.css`)

```css
:root {
  --primary-color: #b45309; /* Gold */
  --primary-light: #d97706; /* Light gold */
  --primary-dark: #92400e; /* Dark gold */

  --spacing-xs: 0.25rem; /* 4px */
  --spacing-sm: 0.5rem; /* 8px */
  --spacing-md: 1rem; /* 16px */
  --spacing-lg: 1.5rem; /* 24px */
  --spacing-xl: 2rem; /* 32px */
  --spacing-2xl: 3rem; /* 48px */
}
```

### Usage

```css
.btn {
  padding: var(--spacing-md) var(--spacing-lg);
  background-color: var(--primary-color);
}

.section {
  padding: var(--spacing-2xl) var(--spacing-md);
}
```

## Components (`components.css`)

### Buttons

```css
.btn {
  padding: 14px 32px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.btn-primary {
  background-color: var(--primary-color);
  color: white;
}

.btn-primary:hover {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(212, 165, 116, 0.4);
}
```

### Cards

```css
.card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
}
```

## Layout (`layout.css`)

### Hero Section

```css
.hero {
  background: linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%);
  padding: 60px 16px;
  display: flex;
  gap: 40px;
}

.hero-content h1 {
  font-size: 48px;
  font-weight: 700;
  animation: fadeInUp 0.8s ease-out;
}
```

### Grid System

```css
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
```

## Animations (`animations.css`)

### Keyframes

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Usage

```css
.hero-content h1 {
  animation: fadeInUp 0.8s ease-out;
}
```

## Responsive (`responsive.css`)

### Breakpoints

- **Mobile**: max-width 640px
- **Tablet**: 641px to 1024px
- **Desktop**: 1025px+

### Example

```css
/* Mobile: max-width 640px */
@media (max-width: 640px) {
  .hero {
    flex-direction: column;
    padding: 40px 16px;
  }

  .hero-content h1 {
    font-size: 24px;
  }
}

/* Desktop: 1025px+ */
@media (min-width: 1025px) {
  .hero {
    padding: 60px 16px;
  }
}
```

## DaisyUI Classes (via Tailwind)

DaisyUI provides pre-built classes:

```html
<!-- Button -->
<button class="btn btn-primary">Click me</button>

<!-- Card -->
<div class="card bg-base-100 shadow-xl">
  <div class="card-body">
    <h2 class="card-title">Card Title</h2>
    <p>Card content...</p>
  </div>
</div>

<!-- Navbar -->
<div class="navbar bg-base-100">
  <div class="flex-1">Logo</div>
  <ul class="menu menu-horizontal px-1">
    <li><a>Item 1</a></li>
  </ul>
</div>

<!-- Input -->
<input type="text" class="input input-bordered w-full" />

<!-- Badge -->
<span class="badge">Label</span>
```

## Naming Conventions

### Class Naming

- **Kebab-case**: `.hero-content`, `.gallery-grid`
- **Component-based**: `.card`, `.btn`, `.navbar`
- **State-based**: `.is-active`, `.is-loading`
- **Utility**: `.transition-smooth`, `.transition-fast`

### Examples

```css
/* Good */
.feature-card {
}
.gallery-grid {
}
.btn-primary {
}
.is-active {
}

/* Avoid */
.FeatureCard {
} /* PascalCase */
.gallery_grid {
} /* Snake_case */
.btn_primary {
} /* Snake_case */
.fancy {
} /* Too generic */
```

## Best Practices

1. **Use variables** for colors, spacing

   ```css
   background: var(--primary-color);
   padding: var(--spacing-lg);
   ```

2. **Follow cascade** - base → components → layout → animations → responsive

   ```
   Don't repeat styles. Override only what changes.
   ```

3. **Mobile-first** media queries

   ```css
   /* Base (mobile) */
   .hero {
     padding: 16px;
   }

   /* Larger screens */
   @media (min-width: 768px) {
     .hero {
       padding: 60px;
     }
   }
   ```

4. **Group related styles**

   ```css
   /* Buttons */
   .btn {
   }
   .btn-primary {
   }
   .btn:hover {
   }

   /* Cards */
   .card {
   }
   .card:hover {
   }
   ```

5. **Comment sections**
   ```css
   /* ============================================
      HERO SECTION
      ============================================ */
   .hero {
   }
   .hero-content {
   }
   ```

## Debugging CSS

**DevTools (F12)**

- Inspect element
- See applied styles
- Test changes live
- Check specificity
- Device emulation

**Common Issues**

- Specificity war: use cascade properly
- Missing imports: check `<link>` tags
- Typos: check spelling carefully
- Cache: force refresh (Ctrl+Shift+R)

---

Next: See `JS-GUIDE.md` for JavaScript details
