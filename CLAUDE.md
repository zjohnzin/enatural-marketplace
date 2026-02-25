# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

eNatural Marketplace — a Brazilian natural products marketplace landing page. Built as a static site with vanilla HTML5, CSS3, and JavaScript (ES6+). No build tools, no package manager, no framework. Portuguese (pt-BR) language throughout.

## Running Locally

No build step. Open `index.html` directly in a browser or serve with any static server:

```bash
# Python
python -m http.server 8000

# Node (npx)
npx serve .
```

There are no test, lint, or build commands — no `package.json` exists.

## Architecture

Three files make up the entire application:

- **`index.html`** (~976 lines) — Semantic HTML with 15+ sections: top bar, sticky navbar, breadcrumb, hero banner (3 slides), trust bar, "Como Funciona" (3 steps), categories grid, products grid (with filter pills), sellers grid, kits/combos, partner brands, newsletter, testimonials, blog preview, FAQ accordion, footer (with security seals). Uses ARIA labels, JSON-LD structured data, Open Graph meta tags, and `<noscript>` fallback.
- **`styles.css`** (~2730 lines) — Complete design system. Defines 90+ CSS custom properties in `:root` for colors, typography, spacing, shadows, radii, and transitions. Includes skeleton loading, glassmorphism effects, pulse animations, FAQ accordion styles, back-to-top button, and responsive rules at 1024px, 768px, 640px, and 375px.
- **`scripts.js`** (~1333 lines) — Data-driven rendering. Product/seller/kit/testimonial/blog data as JS arrays. Render functions generate HTML via template literals. Features: search auto-complete with keyboard navigation, cart counter with localStorage, lazy image loading via IntersectionObserver, smooth scrolling, FAQ accordion, skeleton loading with simulated delay, counter animations, back-to-top button, image zoom hover, cart flyout preview.

### CSS Conventions

- **BEM naming**: `.block__element--modifier` (e.g., `.product-card__image`, `.badge--organic`, `.testimonial-card__author-name`)
- **Design aesthetic**: "Organic Editorial Minimalism"
- **Fonts**: `DM Serif Display` (display/headings) + `Outfit` (body text), loaded via Google Fonts
- **Color palette**: Green scale (`--green-50` to `--green-900`), earth tones (`--earth-*`), terracotta accents, cream backgrounds
- **Responsive breakpoints**: 1024px (tablet), 768px (mobile), 640px (small), 375px (xs) — mobile-first approach
- **Animations**: Scroll-triggered fade-ins via IntersectionObserver, CSS hover transitions, `@keyframes pulse-soft` for CTAs, `@keyframes shimmer` for skeleton loading, `@keyframes fadeIn` for newsletter success

### JavaScript Patterns

- All code runs in global scope (no modules)
- Data arrays (`products`, `sellers`, `kits`, `testimonials`, `blogPosts`) at the top of the file
- Rendering functions produce HTML strings from data and set `innerHTML`
- `initScrollAnimations()` uses IntersectionObserver to add `.visible` class on scroll
- `initNavbar()` adds `.scrolled` class to navbar after 60px scroll offset
- `initFilterPills()` toggles `.active` on category filter buttons and filters product grid
- `initSearchSuggestions()` creates auto-complete dropdown with keyboard navigation
- `initCartCounter()` persists cart state in localStorage with flyout preview
- `initLazyImages()` implements IntersectionObserver-based lazy loading with `data-src`
- `initSmoothScroll()` handles anchor links with reduced-motion support
- `initFAQ()` manages exclusive accordion for `<details>` elements
- `initBackToTop()` creates and controls "back to top" floating button
- `initSkeletonLoading()` injects skeleton placeholders before rendering real content
- `initCounterAnimation()` animates numbers in trust bar when scrolled into view
- `initImageGalleryZoom()` applies mouse-following zoom on product images

### Images

All assets live in `img/` — product photos, hero banner, category icons, and logo. Referenced by relative path in both HTML and JS data objects.

### SEO

- Open Graph + Twitter Card meta tags in `<head>`
- JSON-LD structured data (Organization + WebSite with SearchAction)
- Semantic HTML headings hierarchy (single `<h1>` on hero, `<h2>` for sections)
- Breadcrumb navigation with `aria-label`

### Accessibility

- `aria-label` on all icon-only buttons
- `aria-hidden="true"` on decorative SVGs
- `role` attributes on nav, banner, contentinfo
- `aria-current="page"` on breadcrumb
- `prefers-reduced-motion` respected for animations
- `aria-live="polite"` on cart badge for screen reader updates
