# Codebase Structure

**Analysis Date:** 2026-03-14

## Directory Layout

```
ENATURAL_MARKERPLACE/
├── .github/                    # GitHub Actions workflows and config
├── .planning/                  # Phase planning and analysis documents
├── .opencode/                  # OpenCode plugin config (ignore)
├── backend/                    # Express.js API backend
│   ├── api/
│   │   ├── index.js           # Express app entry point
│   │   └── routes/            # Domain-specific route handlers
│   ├── lib/                   # Middleware and utilities
│   ├── supabase/
│   │   └── migrations/        # SQL migration files
│   └── .env.example           # Environment template
├── docs/                      # Planning and specification documents
│   └── plans/                 # Sprint plans and design specs
├── img/                       # Image assets
│   ├── icons/                 # Icon SVGs
│   ├── hero-*.png/webp        # Hero section images
│   ├── product-*.png/webp     # Product images
│   └── ge-naturais-logo*      # Logo variants
├── index.html                 # Homepage (1,178 lines)
├── product.html               # Product detail page (447 lines)
├── cart.html                  # Shopping cart page (822 lines)
├── privacy.html               # Privacy policy (with inline styles)
├── terms.html                 # Terms of service (with inline styles)
├── 404.html                   # Not found page
├── scripts.js                 # Main application logic (5,893 lines)
├── scripts.min.js             # Minified production build
├── styles.css                 # Design system & component styles (7,675 lines)
├── styles.min.css             # Minified production CSS
├── service-worker.js          # PWA service worker
├── manifest.json              # PWA manifest
├── favicon.svg                # Brand favicon
├── robots.txt                 # SEO robots file
├── sitemap.xml                # SEO sitemap
├── CLAUDE.md                  # Project guidelines for AI assistants
├── CONVENTIONS.md             # Coding conventions reference
├── TASKS.md                   # Current task tracking
├── .lighthouserc.json         # Lighthouse CI config
├── .gitignore                 # Git ignore rules
├── playwright.*.config.cjs    # Playwright test configs
└── nul                        # Empty placeholder file
```

---

## Directory Purposes

**frontend root directory:**
- **Purpose:** Static HTML pages and shared assets (CSS, JS, images)
- **Contains:**
  - Entry pages: `index.html` (homepage), `product.html`, `cart.html`
  - Legal pages: `privacy.html`, `terms.html`
  - Error page: `404.html`
  - Shared resources: `scripts.js`, `styles.css`, `styles.min.js`, `styles.min.css`
  - Service worker: `service-worker.js`
  - Metadata: `manifest.json`, `robots.txt`, `sitemap.xml`, `favicon.svg`

**backend/**
- **Purpose:** REST API server (Express.js on Vercel Serverless)
- **Contains:** API routes organized by domain, middleware, database utilities
- **Key:** Node.js backend with Supabase PostgreSQL integration

**backend/api/**
- **Purpose:** HTTP endpoint handling and request/response logic
- **Key files:**
  - `index.js` — Express app initialization, middleware setup, route registration
  - `routes/*.js` — 15 domain modules (auth, products, cart, checkout, etc.)

**backend/api/routes/**
- **Purpose:** Request handlers grouped by business domain
- **Files:**
  - `auth.js` — User registration, login, logout, profile, password reset
  - `products.js` — Product listing, search, detail, SKU management
  - `categories.js` — Category list and product filtering by category
  - `cart.js` — Cart CRUD operations, session-based anonymous cart
  - `checkout.js` — Shipping calculation, payment tokenization, order creation
  - `orders.js` — Order history, detail, cancellation, tracking
  - `shipping.js` — Shipping rate lookup (integration with provider)
  - `reviews.js` — Product reviews (CRUD + moderation)
  - `wishlist.js` — Favorite product tracking
  - `newsletter.js` — Email subscription management
  - `sellers.js` — Seller profile, registration, product management
  - `addresses.js` — User address book (CRUD + default address)
  - `admin.js` — Admin dashboard (order stats, seller approval, review moderation)
  - `blog.js` — Blog posts and categories
  - `loyalty.js` — Loyalty points system
  - `webhooks.js` — Payment provider webhooks (Stripe, etc.)

**backend/lib/**
- **Purpose:** Cross-cutting utilities and middleware
- **Contains:**
  - `auth-middleware.js` — JWT verification, `requireAuth()` decorator
  - `supabase.js` or similar — Supabase client initialization
  - Validators — schema validation functions
  - Error handlers — error response formatting
  - Constants — environment configuration

**backend/supabase/**
- **Purpose:** Database schema and migrations
- **Contains:** SQL migration files in `/migrations/` folder
- **Generated:** No — hand-written and checked into git

**docs/**
- **Purpose:** Product documentation, planning, and specifications
- **Contains:**
  - Sprint plans (numbered by date)
  - Design specifications
  - Product requirements
  - Implementation guides

**img/**
- **Purpose:** All visual assets (images, icons, logos)
- **Contains:**
  - `ge-naturais-logo.png`, `ge-naturais-logo.webp` — Brand logo variants
  - `ge-naturais-logo-white.webp` — Logo for dark backgrounds
  - `hero-banner*.{png,webp}` — Hero section images (3 responsive sizes)
  - `hero-kits*.{png,webp}` — Kits/combos section images
  - `hero-sellers*.{png,webp}` — Sellers section images
  - `product-*.webp` — Product images (honey, matcha, oils, granola, supplements, tea)
  - `icons/` — Icon SVGs and PNG fallbacks

**.planning/codebase/**
- **Purpose:** GSD codebase analysis documents (generated by `/gsd:map-codebase`)
- **Contains:** ARCHITECTURE.md, STRUCTURE.md, STACK.md, INTEGRATIONS.md, CONVENTIONS.md, TESTING.md, CONCERNS.md

---

## Key File Locations

**Entry Points:**

- `index.html` — Homepage landing page with 15+ sections (hero, products, sellers, testimonials, FAQ, newsletter)
- `backend/api/index.js` — Express server entry point; mounts all routes under `/api/*`

**Configuration:**

- `.env.example` — Template for backend environment variables (in `backend/` directory)
- `.lighthouserc.json` — Lighthouse CI performance monitoring config
- `manifest.json` — PWA manifest (app name, icons, start_url, display mode)
- `.gitignore` — Git ignore rules (node_modules, .env, dist files)

**Core Logic:**

- `scripts.js` — 5,893 lines of client-side JavaScript: API client, data rendering, UI interactions, animations
- `styles.css` — 7,675 lines of design system: CSS variables, component styles, responsive rules, animations
- `service-worker.js` — 4,460 lines of PWA caching strategy

**Business Logic:**

- `backend/api/routes/auth.js` — User authentication (Supabase Auth integration)
- `backend/api/routes/products.js` — Product catalog management
- `backend/api/routes/cart.js` — Shopping cart operations
- `backend/api/routes/checkout.js` — Payment and order creation
- `backend/api/routes/orders.js` — Order lifecycle management

**Testing:**

- `playwright.cro.config.cjs` — Lighthouse/CRO tests for conversion rate optimization
- `playwright.docs.config.cjs` — Documentation/spec tests
- `docs/homepage-cro.spec.js` — CRO test specifications

---

## Naming Conventions

**Files:**

- **HTML:** Lowercase with hyphen separators (e.g., `index.html`, `product.html`, `privacy.html`)
- **JavaScript:**
  - Frontend: `scripts.js`, `service-worker.js`
  - Backend: `index.js`, route names match domain (e.g., `auth.js`, `products.js`)
- **CSS:** `styles.css`, `styles.min.css`
- **Images:**
  - Product images: `product-{type}.{png,webp}` (e.g., `product-honey.png`)
  - Hero banners: `hero-{section}.{png,webp}` (e.g., `hero-banner.webp`)
  - Logo: `ge-naturais-logo{-variant}.{png,webp,svg}`
  - Icons: Lowercase descriptive names in `img/icons/` folder

**CSS Classes (BEM):**

- **Block:** `.product-card`, `.navbar`, `.testimonial-card`
- **Element:** `.product-card__image`, `.product-card__name`, `.navbar__logo`
- **Modifier:** `.product-card--featured`, `.badge--organic`, `.button--primary`
- **State:** `.is-active`, `.is-loading`, `.is-visible`

**JavaScript Functions:**

- **Rendering:** `render{ComponentName}()` (e.g., `renderProducts()`, `renderSellers()`)
- **Initialization:** `init{Feature}()` (e.g., `initNavbar()`, `initCartCounter()`)
- **Helpers:** `{verb}{Noun}()` (e.g., `escapeHTML()`, `toWebP()`)
- **Callbacks:** `handle{Event}()` or `on{Event}()` (e.g., `handleCartUpdate()`)

**HTML IDs:**

- Kebab-case matching semantic purpose (e.g., `#productsGrid`, `#cookieBanner`, `#cartCounter`)
- Page-specific IDs prefixed (e.g., `#productAddToCart` on product page, `#cartCheckoutBtn` on cart page)

**CSS Custom Properties:**

- **Colors:** `--{color}-{shade}` (e.g., `--green-900`, `--earth-700`, `--terracotta`)
- **Spacing:** `--space-{size}` in multiples of 4px (e.g., `--space-4`, `--space-16`)
- **Typography:** `--font-{role}` (e.g., `--font-display`, `--font-body`)
- **Shadows:** `--shadow-{intensity}` (e.g., `--shadow-sm`, `--shadow-lg`)
- **Radii:** `--radius-{size}` (e.g., `--radius-md`, `--radius-xl`)

**API Endpoints:**

- Verb-first RESTful paths (e.g., `/api/products`, `/api/cart/items`, `/api/orders/{id}/tracking`)
- Namespaced by domain (e.g., `/api/auth/*`, `/api/sellers/*`, `/api/admin/*`)

---

## Where to Add New Code

**New Feature (end-to-end):**

1. **Frontend UI:**
   - Add HTML structure to appropriate page (`index.html`, `product.html`, or `cart.html`)
   - Add CSS component block in `styles.css` following BEM naming
   - Add JavaScript handler/renderer in `scripts.js` with `init{Feature}()` function
   - Call `init{Feature}()` from DOMContentLoaded handler (line 5859–5892)

2. **Backend API:**
   - Create route handler in `backend/api/routes/{domain}.js` or new file if new domain
   - Register route in `backend/api/index.js` (line ~80–120)
   - Add validation schema in `backend/lib/validators.js` if needed
   - Add Supabase table + row-level security in `backend/supabase/migrations/`

3. **Test Coverage:**
   - For browser tests: add spec to `playwright.*.config.cjs`
   - For API endpoints: manual test via Postman or API client

**New Component/Module:**

- **UI Component:**
  - HTML template in target page
  - CSS in `styles.css` under `.{component-name}` block
  - JS handler in `scripts.js` as `init{ComponentName}()` IIFE

- **Backend Module:**
  - New file `backend/api/routes/{feature}.js` with Express Router
  - Register in `backend/api/index.js` as `app.use('/api/{feature}', {feature}Routes)`

**Utilities:**

- **Client-side helpers:** Add to `scripts.js` in UTILS section (lines 6–33)
- **Server-side helpers:** Add to `backend/lib/` with clear module exports
- **Shared validation schemas:** Add to `backend/lib/validators.js`

**Images:**

- Place in `img/` directory with semantic naming
- Use WebP format for new images (provide PNG fallback for older browsers)
- Reference in CSS/JS via relative path: `img/product-honey.webp` or `img/hero-banner-640w.webp`

---

## Special Directories

**node_modules/ (backend only):**
- **Purpose:** NPM dependency installation
- **Generated:** Yes (from `npm install`)
- **Committed:** No (in `.gitignore`)
- **Note:** Frontend has no build system; no node_modules in frontend root

**dist/ (if added):**
- **Purpose:** Minified/compiled production assets
- **Generated:** Yes (from minification script)
- **Committed:** Partially — `scripts.min.js`, `styles.min.css` are checked in for CDN delivery
- **Current:** Manually minified; consider build script if auto-minification needed

**.git/:**
- **Purpose:** Git repository metadata
- **Generated:** Yes (on `git init`)
- **Committed:** No (system folder)

**.github/workflows/:**
- **Purpose:** GitHub Actions CI/CD automation
- **Contains:** YAML workflow files for automated testing, builds, deployments
- **Examples:** Lighthouse CI runner, automated PR checks

**.env files (backend/only):**
- **Purpose:** Local development environment configuration
- **Contains:** Supabase keys, API tokens, database URLs
- **Committed:** No (in `.gitignore`)
- **Template:** `backend/.env.example` provides reference

**.planning/codebase/:**
- **Purpose:** GSD codebase analysis and phase planning documents
- **Generated:** Yes (via `/gsd:map-codebase` orchestrator command)
- **Committed:** Yes
- **Consumed by:** `/gsd:plan-phase`, `/gsd:execute-phase` commands

---

## Development Workflow

**Adding a new product feature:**

1. Add feature HTML in appropriate section of `index.html` or create new page
2. Style with BEM-namespaced CSS in `styles.css`
3. Implement interactivity in `scripts.js` with `init{Feature}()` function
4. If needs backend: create route in `backend/api/routes/{domain}.js`
5. Test in browser: `python -m http.server 8000` from root
6. Commit changes with message: `feat: {description}` (Portuguese allowed)

**Deploying:**

- Frontend: Push to master, GitHub Actions builds/deploys static site to hosting
- Backend: Push to master, Vercel Serverless Functions auto-deploy `/api/*` routes
- Images: Serve via CDN (images should be WebP with PNG fallback)

**Local Testing:**

```bash
# Frontend only
python -m http.server 8000
# Visit http://localhost:8000/

# Backend + Frontend
cd backend
npm install
# Set .env file with Supabase keys
npm start
# Frontend calls http://localhost:3000/api/*
```

---

*Structure analysis: 2026-03-14*
