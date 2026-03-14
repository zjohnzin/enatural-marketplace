# Technology Stack

**Analysis Date:** 2026-03-14

## Languages

**Primary:**
- HTML5 - Semantic markup for pages: `index.html`, `product.html`, `cart.html`, `privacy.html`, `terms.html`
- CSS3 - Design system with custom properties, responsive breakpoints: `styles.css`
- JavaScript (ES6+) - Client-side rendering, interactions, data management: `scripts.js`

**Backend (Optional/Separate):**
- Node.js - Backend API implementation in `backend/` directory
- JavaScript (ES6) - Backend services: `backend/api/index.js`, `backend/lib/`

## Runtime

**Environment:**
- Browser - All client code runs in browser (no build step)
- Node.js >=18.0.0 - Backend API runtime (optional, separate deployment)

**Package Manager:**
- Frontend: None (vanilla HTML/CSS/JS - no `package.json`)
- Backend: npm - Defined in `backend/package.json`
- Lockfile: Backend has `package-lock.json` (standard npm)

## Frameworks

**Frontend:**
- No frameworks - Pure vanilla HTML5, CSS3, ES6+
- Static site architecture with no build tools

**Backend (if deployed):**
- Express.js ^4.18.2 - HTTP server framework
- Helmet ^7.1.0 - Security headers middleware
- CORS ^2.8.5 - Cross-origin resource sharing
- express-rate-limit ^7.1.5 - Rate limiting middleware

## Key Dependencies

**Frontend External Libraries (loaded via CDN):**
- Google Fonts - `DM Serif Display` (display) and `Outfit` (body) - loaded via `<link rel="stylesheet">` in `<head>`
- Google Analytics 4 - Optional GA4 integration (commented out in `index.html` by default)
- Google Tag Manager - For event tracking (referenced in CSP policy)

**Frontend Local APIs:**
- Web APIs used: `localStorage`, `crypto.randomUUID()`, `IntersectionObserver`, `fetch()`, `localStorage`, `details` HTML element

**Backend Dependencies:**
- @supabase/supabase-js ^2.39.0 - PostgreSQL + Auth + Storage backend
- jsonwebtoken ^9.0.2 - JWT token management
- joi ^17.11.0 - Data validation schemas
- vercel ^33.0.0 - Deployment platform CLI

**Backend Integrations (referenced in code):**
- Yampi API - E-commerce platform integration - `backend/lib/yampi-client.js`
- Appmax API - Product management service - `backend/lib/appmax-client.js`
- Supabase - PostgreSQL database + auth - `backend/lib/supabase.js`

## Configuration

**Environment:**
- Frontend: No `.env` file required - fully static
- Backend: `.env.example` present at `backend/.env.example` (contains configuration template for Supabase, Yampi, Appmax credentials)
- Frontend API endpoint: Configurable via `window.__GE_API_URL` (defaults to `/api`)

**Build & Deploy:**
- Frontend: No build step - serve files directly via any static server
- Backend: Vercel platform configuration in `backend/vercel.json`
- Service Worker caching: `service-worker.js` with cache-first + network-first strategies

## Platform Requirements

**Development:**
- Browser: Modern browser with ES6+ support (tested via Lighthouse CI)
- Static server: Python (`python -m http.server 8000`) or Node.js (`npx serve .`)
- Frontend testing: Playwright (configured in `playwright.cro.config.cjs` and `playwright.docs.config.cjs`)
- Node.js >=18.0.0 for backend development (if using backend)

**Production:**
- Frontend: Any static hosting (Vercel, GitHub Pages, S3, CDN) - files in root directory
- Backend: Vercel Serverless Functions (via `vercel.json`) or Node.js hosting
- CDN: Google Fonts for typography
- PWA: Manifest.json present with service worker support

## Test Infrastructure

**Frontend Testing:**
- Playwright - Browser testing framework
- Config: `playwright.cro.config.cjs` (tests in `docs/` directory matching `**/*cro*.spec.js`)
- Config: `playwright.docs.config.cjs` (tests in `docs/` directory matching `**/*.spec.js`)
- Web server: Python built-in HTTP server on port 8000

**Quality Tools:**
- Lighthouse CI - Performance/accessibility/SEO audits
- Config: `.lighthouserc.json` with thresholds:
  - Performance: ≥0.85
  - Accessibility: ≥0.90 (error on failure)
  - Best Practices: ≥0.90
  - SEO: ≥0.90
- Test URLs: `http://localhost/index.html`, `http://localhost/product.html`, `http://localhost/cart.html`

## Security

**Content Security Policy (meta tag):**
- default-src 'self'
- script-src 'self' 'unsafe-inline' (for GA4 support) + Google Analytics CDN
- style-src 'self' 'unsafe-inline' (for inline styles) + Google Fonts
- font-src 'self' + Google Fonts CDN
- img-src 'self' data: https: (allows WebP + PNG + external images)
- connect-src 'self' + Google Analytics API

**Security Headers (backend):**
- Helmet.js configured for standard OWASP headers
- HTTPS enforced in production
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin

## Data Persistence

**Frontend:**
- localStorage - Session ID, auth tokens, user profile, cart state
- Keys: `ge_naturais_session_id`, `ge_naturais_token`, `ge_naturais_refresh_token`, `ge_naturais_user`, `ge_naturais_cookie_consent`

**Backend:**
- Supabase PostgreSQL - Primary database
- Schema managed via `backend/supabase/` directory
- Auth via Supabase JWT tokens + custom middleware

## CDN & External Assets

**Fonts:**
- Google Fonts preconnect: `https://fonts.googleapis.com`, `https://fonts.gstatic.com`
- Font weights: 300, 400, 500, 600, 700 (Outfit), regular (DM Serif Display)

**Analytics & Tracking:**
- Google Analytics 4 (optional, disabled by default - requires GA measurement ID setup)
- Google Tag Manager events tracked via `gtag('event', ...)` calls

**Images:**
- Local serving from `img/` directory
- WebP + PNG fallbacks for all hero and product images
- Responsive images via `data-src` lazy loading attributes

---

*Stack analysis: 2026-03-14*
