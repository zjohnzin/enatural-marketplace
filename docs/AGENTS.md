# Repository Guidelines — GE Naturais Marketplace

## Project Overview
Static landing page for a Brazilian natural products marketplace. Built with vanilla
HTML5, CSS3, and ES6+ JavaScript — **no build system, no package manager, no framework**.
All UI content is in Portuguese (pt-BR).

## File Map
| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | ~1021 | Semantic markup: 15+ sections, JSON-LD, Open Graph, ARIA, breadcrumb, FAQ |
| `styles.css` | ~3325 | Full design system: tokens, BEM components, responsive rules, animations |
| `scripts.js` | ~1332 | Data arrays, render functions, init functions, interactions |
| `img/` | — | All image assets (products, hero, categories, logo) |
| `CONVENTIONS.md` | — | Canonical coding standards (read before editing) |
| `TASKS.md` | — | Multi-agent task board; update `[ ]` → `[/]` → `[x]` as you work |

There is no `src/`, build output directory, or backend.

---

## Commands

### Development server
```bash
python -m http.server 8000   # Python 3 — open http://localhost:8000
npx serve .                  # Node.js alternative
```

### Validation (run before every commit)
```bash
node --check scripts.js      # Syntax-check JavaScript — no output = OK
```

There is **no automated test suite**. There are no npm scripts. Do not create a
`package.json` unless the task explicitly requires it.

---

## Manual Testing Checklist
Run after every UI change (open browser at `http://localhost:8000`):

- [ ] No console errors on initial load
- [ ] Responsive layout correct at 1440px / 1024px / 768px / 640px / 375px
- [ ] Hero carousel auto-advances and responds to dots/arrows
- [ ] Category filter pills update the product grid
- [ ] Search suggestions dropdown appears and supports keyboard navigation
- [ ] Cart counter badge increments; flyout preview appears on hover
- [ ] FAQ accordion: only one item open at a time
- [ ] Back-to-top button appears after 500px scroll
- [ ] Skeleton placeholders appear before content loads (~800ms)
- [ ] Counter animations trigger when trust bar enters viewport
- [ ] Newsletter form shows success state on valid submit
- [ ] WhatsApp float button toggles popup; closes on outside click
- [ ] Wishlist (heart) toggle works on product cards
- [ ] `node --check scripts.js` exits cleanly

---

## HTML Conventions

- **Indentation**: 2 spaces
- **Language**: All visible copy in `pt-BR`; `<html lang="pt-BR">`
- **Semantics**: Use `<section>`, `<nav>`, `<footer>`, `<article>`, `<details>/<summary>`
  — avoid `<div>` soup
- Every main section has an `id` for anchor navigation and JS targeting
- **Accessibility**:
  - `aria-label` on all icon-only buttons
  - `alt` text on every `<img>`
  - `aria-hidden="true"` on decorative SVGs
  - `aria-live="polite"` on dynamic regions (e.g. cart badge)
  - Respect `prefers-reduced-motion` in JS animations
- **JS hooks** — use these exact IDs for JS-targeted containers:
  `testimonialGrid`, `blogGrid`, `productsGrid`, `sellersGrid`, `kitsGrid`, `faq`
- Include `<noscript>` fallback for JS-rendered content
- SEO: maintain Open Graph meta tags and JSON-LD structured data in `<head>`

---

## CSS Conventions

- **Indentation**: 2 spaces
- **Naming**: BEM — `.block__element--modifier`
  - Good: `.product-card__cart-btn`, `.faq__item--open`, `.badge--organic`
  - Bad: `.productCartBtn`, `.card-title`, `#cartBtn`
- **Never hardcode colors** — always use CSS custom properties:
  ```css
  /* Good */  color: var(--green-700);
  /* Bad */   color: #2D6A4F;
  ```
- **No `!important`** unless truly unavoidable; add a comment explaining why
- **Design tokens** live in `:root` inside `styles.css` — add new ones there, not inline
- **Responsive breakpoints** (mobile-first approach):
  | Token | Value |
  |-------|-------|
  | tablet | `max-width: 1024px` |
  | mobile | `max-width: 768px` |
  | small | `max-width: 640px` |
  | xs | `max-width: 375px` |
- **Typography**: `var(--font-display)` → DM Serif Display (headings); `var(--font-body)` → Outfit (body/UI)
- **Spacing**: use `var(--space-N)` — 1=4px, 2=8px, 3=12px, 4=16px, 6=24px, 8=32px, 12=48px, 16=64px
- **Skeleton classes**: `.skeleton`, `.skeleton-text`, `.skeleton-image`, `.skeleton-card`
- **Scroll-triggered fades**: add class `.fade-in` in HTML; JS adds `.visible` via IntersectionObserver
- **Glassmorphism hovers**: `backdrop-filter: blur(8px)` + semi-transparent `rgba` border

---

## JavaScript Conventions

- **Indentation**: 2 spaces
- **Scope**: everything runs in global scope (no ES modules, no bundler)
- **Syntax**: ES6+ — `const`/`let`, arrow functions, template literals, destructuring
- **Never use `var`**

### Naming patterns
| Type | Pattern | Example |
|------|---------|---------|
| Data array | `const nounPlural = [...]` | `const testimonials = [...]` |
| Render function | `renderNoun()` | `renderBlogPreview()` |
| Init function | `initNoun()` | `initCartCounter()` |
| DOM ID selector | `document.getElementById('camelCase')` | `getElementById('productsGrid')` |

### Patterns in use
- **Rendering**: build HTML strings with template literals → set `element.innerHTML`
- **Events**: prefer event delegation (`parent.addEventListener` + `e.target.closest()`)
- **Persistence**: `localStorage` for cart state and user preferences
- **Lazy loading**: `IntersectionObserver` with `data-src` → `src` swap
- **Scroll animations**: `IntersectionObserver` → add `.visible` class
- **Skeleton loading**: inject `.skeleton-card` placeholders first, then `setTimeout(fn, 800)` to render real content and remove skeletons
- **Guard clauses**: bail out early if a required DOM element is missing:
  ```js
  const el = document.getElementById('foo');
  if (!el) return;
  ```
- **Error handling**: wrap risky operations (localStorage, fetch) in try/catch; log to console with a descriptive prefix: `console.warn('[initCartCounter]', err)`

### Initialization
All `init*()` and `render*()` calls are registered at the bottom of `scripts.js`
inside a single `DOMContentLoaded` listener — keep this pattern:
```js
document.addEventListener('DOMContentLoaded', () => {
  initSkeletonLoading(); // always first — shows placeholders
  render*();             // populate grids
  init*();               // attach behaviours
});
```

---

## Key Color Palette (quick reference)
| Variable | Hex | Usage |
|----------|-----|-------|
| `--green-900` | `#1B4332` | Primary dark, navbar background |
| `--green-700` | `#2D6A4F` | Primary, links |
| `--green-500` | `#52B788` | Accent, active states |
| `--green-100` | `#D8F3DC` | Light backgrounds |
| `--cream` | `#FEFDF5` | Page background |
| `--terracotta` | `#C1694F` | Sale badges, warm accents |
| `--earth-700` | `#8B5E3C` | Secondary text, earth tones |

---

## Commit Format
```
feat: add newsletter success state
fix: correct filter tag mapping for lactose-free products
style: refine testimonial card spacing
refactor: simplify initFAQ accordion logic
```

PRs must include: description of changes, viewport sizes tested, any console errors checked.
Do not commit secrets, tokens, or `.env` files.

---

## Multi-Agent Collaboration
This repo is shared between multiple AI agents:
- **Copilot** → `styles.css` only
- **Claude** → `index.html` only
- **Codex** → `scripts.js` only

Before starting a task: read `CONVENTIONS.md` and check `TASKS.md`.
After completing a task: update your task status in `TASKS.md` and run the validation command.
