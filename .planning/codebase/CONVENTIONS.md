# Coding Conventions

**Analysis Date:** 2026-03-14

## Naming Patterns

**Files:**
- Entry points: `index.html`, `product.html`, `cart.html`, `privacy.html`, `terms.html`
- Stylesheets: `styles.css` (main design), `styles.min.css` (production minified)
- Scripts: `scripts.js` (main application logic), `scripts.min.js` (production minified)
- Test files: `*.spec.js` (e.g. `browser-validation.spec.js`, `homepage-cro.spec.js`)
- All filenames use kebab-case: lowercase with hyphens

**CSS Classes (BEM Naming):**
- Pattern: `.block__element--modifier`
- Block: `.navbar`, `.product-card`, `.testimonial-card`, `.hero`, `.newsletter`
- Element: `.navbar__logo`, `.product-card__image`, `.product-card__rating`, `.product-card__cart-btn`
- Modifier: `.badge--organic`, `.badge--sale`, `.hero__dot.active`, `.filter-pill.active`
- Examples from codebase:
  - `product-card__image`, `product-card__body`, `product-card__name`, `product-card__price`, `product-card__cart-btn`
  - `testimonial-card__header`, `testimonial-card__avatar`, `testimonial-card__author-name`
  - `navbar__logo`, `navbar__search`, `navbar__menu-toggle`, `navbar__cart-count`
  - `hero__slider`, `hero__dot`, `hero__arrow`, `hero__benefits`
  - `newsletter__form`, `newsletter__input`, `newsletter__btn`, `newsletter__consent`

**HTML IDs (snake-case with hyphens):**
- `id="navbar"`, `id="main-content"`, `id="menuToggle"`, `id="productsGrid"`, `id="newsletter"`, `id="testimonialGrid"`
- IDs used for: section anchors, form targets, JavaScript selectors, landmark regions
- Pattern: lowercase, short, descriptive

**JavaScript Functions:**
- Naming: camelCase for all functions and variables
- Examples: `renderProducts()`, `initScrollAnimations()`, `matchesFilterDefinition()`, `escapeHTML()`, `toWebP()`, `trackEvent()`
- Utility functions grouped at top: `escapeHTML()`, `toWebP()`, `trackEvent()`
- Initialization functions: `init*()` pattern (e.g., `initFilterPills()`, `initSearchSuggestions()`, `initNavbar()`)
- Private/internal variables: use descriptive names (e.g., `filterMap`, `currentSearchQuery`, `products`, `sellers`)

**JavaScript Objects/Namespaces:**
- IIFE modules: `Api = (() => { ... })()` — object pattern for centralized API client
- Data arrays declared globally: `products`, `sellers`, `kits`, `testimonials`, `blogPosts`
- Constants in UPPERCASE with underscores: `BASE_URL`, `TOKEN_KEY`, `SESSION_KEY`, `REFRESH_KEY`, `USER_KEY`

## Code Style

**Formatting:**
- No linting/formatting tools configured (no ESLint, Prettier, Biome detected)
- Manual code style applied throughout
- Line length: variable (no strict limit enforced)
- Indentation: 2 spaces (observed in HTML, CSS, JavaScript)

**Semicolons:**
- Used consistently on all statements
- Exception: optional semicolons after closing braces in control structures

**Quotes:**
- Single quotes (`'`) for JavaScript strings (primary)
- Double quotes (`"`) in HTML attributes
- Template literals (backticks) for multi-line strings and interpolation

**Spacing:**
- Space after keywords: `if (condition)`, `function name()`
- Space around operators: `a = b`, `a + b`, `a > b`
- No space inside parentheses: `fn()` not `fn( )`
- Space before opening brace in functions: `function name() {`

## Import Organization

**Order (JavaScript):**
1. Utility functions at top: `escapeHTML()`, `toWebP()`, `trackEvent()`
2. API client module: `const Api = (() => { ... })()`
3. Data arrays: `let products = [...]`, `let sellers = [...]`
4. Badge labels mapping: `const badgeLabels = { ... }`
5. SVG icon definitions: `const starSVG = '...'`, `const heartSVG = '...'`
6. Render functions: `function renderProducts()`, `function renderSellers()`
7. Handler/initialization functions: `function initScrollAnimations()`, `function initNavbar()`
8. DOMContentLoaded event and init calls at end

**HTML Structure:**
- Semantic elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- External scripts loaded at end of `<body>`: `<script src="scripts.js"></script>`
- Stylesheets in `<head>`: `<link rel="stylesheet" href="styles.css">`
- Meta tags, icons, fonts in `<head>` before `</head>`

**CSS:**
- Design tokens in `:root` at start: colors, typography, spacing, shadows, radii, transitions
- Base/reset rules after `:root`
- Global accessibility rules: `.sr-only`, `.skip-link`, `:focus-visible`
- Component classes organized by section (top-bar, navbar, hero, products, etc.)
- Responsive rules at end of component, using mobile-first approach
- Breakpoints: 1024px, 768px, 640px, 375px

## Error Handling

**Patterns:**
- Try-catch blocks for localStorage operations (silent fallback):
  ```javascript
  try { localStorage.setItem(TOKEN_KEY, token); }
  catch { /* storage full or blocked */ }
  ```
- Graceful degradation for missing DOM elements:
  ```javascript
  const grid = document.getElementById('productsGrid');
  if (!grid) return;  // Early exit if element not found
  ```
- Network errors wrapped in promise `.catch()` handlers:
  ```javascript
  const data = await res.json().catch(() => ({}));
  ```
- Feature detection before using APIs:
  ```javascript
  if (!('IntersectionObserver' in window)) {
    fadeEls.forEach(el => el.classList.add('visible'));
    return;
  }
  ```
- Null/undefined checks using optional chaining (`?.`) and nullish coalescing (`??`):
  ```javascript
  const token = crypto.randomUUID ? crypto.randomUUID()
    : 'fallback-value';
  ```

## Logging

**Framework:** Native `console` object (no external logging library)

**Patterns:**
- Error logging: `console.error('[Context]', path, err)` — includes function/module context in brackets
- Example: `console.error('[Api.request]', path, err)`
- Errors from network or parsing failures logged
- Silent failures for non-critical operations (GA tracking, localStorage, optional features)
- No console.log statements in production code (kept clean)

## Comments

**When to Comment:**
- File headers with description and purpose:
  ```javascript
  /* ============================================================
     GE Naturais Marketplace — Scripts
     Handles: data rendering, animations, carousel, interactions
     ============================================================ */
  ```
- Section markers for code organization:
  ```javascript
  // ========== API CLIENT ==========
  // ========== PRODUCT DATA ==========
  // ========== RENDER FUNCTIONS ==========
  ```
- Complex logic explaining the "why" not the "what":
  ```javascript
  // Handle 401 — attempt token refresh once
  if (res.status === 401 && getRefreshToken() && !options._retried) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return request(path, { ...options, _retried: true });
    }
    clearAuth();
  ```
- Algorithm explanations (e.g., random UUID generation with fallback)

**JSDoc/TSDoc:**
- Used sparingly for public functions and utility methods
- Examples:
  ```javascript
  /**
   * GA4 event tracking helper.
   * Safely calls gtag() if available; no-ops otherwise.
   * @param {string} eventName - GA4 event name (e.g. 'add_to_cart')
   * @param {Object} [params] - Optional event parameters
   */
  const trackEvent = (eventName, params = {}) => { ... }

  /**
   * Centralized API client for all backend communication.
   * Handles: base URL, JWT auth, session ID, request/response,
   * error normalization, and graceful fallback.
   */
  const Api = (() => { ... })();

  /**
   * Core fetch wrapper with auth, error handling, and retry.
   * @param {string} path - API path (e.g. '/products')
   * @param {Object} [options] - fetch options override
   * @returns {Promise<Object>} parsed JSON response
   * @throws {{ status, error, message }} on failure
   */
  const request = async (path, options = {}) => { ... }
  ```

## Function Design

**Size:**
- Small, focused functions with single responsibility
- Render functions: 50–100 lines (produce HTML, no side effects except DOM)
- Handler functions: 10–40 lines (respond to events or API calls)
- Init functions: 15–30 lines (set up event listeners and observers)

**Parameters:**
- Functions accept minimal parameters
- Complex data passed as objects: `{ product_id, sku_id, quantity, price }`
- Optional parameters indicated with defaults: `(eventName, params = {})`
- Destructuring used for object parameters:
  ```javascript
  const addItem = ({ product_id, sku_id, quantity, price, product_name, product_image }) =>
    post('/cart/items', { ... })
  ```

**Return Values:**
- Render functions return HTML strings (via template literals)
- Promise-returning functions clearly async: `async (path, options = {})`
- Utility functions return primitive values or objects
- No implicit returns; explicit `return` or template literal result

**Arrow Functions vs Regular:**
- Arrow functions used for callbacks and short utilities: `const fn = () => {}`
- Regular function declarations for named functions: `function renderProducts() {}`
- Const function declarations for API endpoints: `const get = (path, params) => { ... }`

## Module Design

**Exports:**
- No module system (no ES6 import/export) — global scope
- Centralized API client as IIFE: `const Api = (() => { ... })()`
- Data arrays accessible globally: `products`, `sellers`, `kits`
- Functions called directly: `renderProducts()`, `initScrollAnimations()`

**Barrel Files:**
- Not applicable (no module structure)
- All code in three main files: `index.html`, `styles.css`, `scripts.js`

**Global Namespace:**
- Functions defined globally (pollution minimized through IIFE for API client)
- Event listeners attached to specific DOM elements (scoped behavior)
- Data isolation using function scope and const/let declarations

## HTML Semantic Structure

**Document Outline:**
- Single `<h1>` per page (hero section title)
- Logical `<h2>` hierarchy for sections (products, kits, testimonials, FAQ, etc.)
- Proper heading nesting: h1 > h2 > h3 (no skips)

**Landmark Regions:**
- `<header>` or `role="banner"` for top bar
- `<nav>` with `role="navigation"` and `aria-label` for navigation
- `<main id="main-content">` wraps primary content
- `<footer>` or `role="contentinfo"` for footer

**ARIA & Accessibility:**
- `aria-label` on icon-only buttons
- `aria-hidden="true"` on decorative SVGs
- `role="group"` on filter groups
- `aria-live="polite"` on dynamic content (cart count, product grid)
- `aria-current="page"` on active breadcrumb
- `aria-label` on form inputs and searches
- `role="article"` on card components
- `tabindex="0"` on interactive cards

---

*Convention analysis: 2026-03-14*
