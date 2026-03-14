# Codebase Concerns

**Analysis Date:** 2026-03-14

## Critical Gaps: Frontend Landing vs Backend Marketplace

**Issue:** Frontend is a high-quality static landing page; backend skeleton exists but no integration bridge between them.

**Files:** `index.html`, `product.html`, `cart.html`, `scripts.js` (frontend); `backend/api/index.js` (backend stub)

**Impact:** Frontend data is hardcoded in `scripts.js` (arrays); backend API exists but frontend never calls it. Any data changes require source code edits.

**Fix approach:**
- Establish API contract between frontend and backend
- Implement fallback strategy: try API first, fallback to hardcoded data
- Replace hardcoded data arrays with API fetch calls

---

## Tech Debt

### Placeholder Google Analytics ID

**Issue:** GA4 Measurement ID placeholder `G-XXXXXXXXXX` in all HTML files and scripts.

**Files:**
- `index.html` L6-15 (GA4 script commented and disabled)
- `scripts.js` L25-33 (trackEvent helper with no-op if gtag unavailable)

**Impact:** Analytics not functional. No visitor tracking, no conversion metrics, no user behavior data.

**Fix approach:**
- Replace placeholder with real Measurement ID from Google Analytics setup
- Uncomment GA4 `<script>` block in HTML `<head>`
- Test event tracking: add_to_cart, wishlist, search, filter, newsletter, product click
- Monitor GA4 dashboard for data collection

---

### Newsletter Form Collects But Discards Data

**Issue:** Newsletter form validates email, displays success message: "Your 10% coupon sent to [email]" — but never sends anything and creates no coupon.

**Files:** `scripts.js` L1175-1196 (form handler, preventDefault); `backend/api/routes/newsletter.js` (exists but unused)

**Impact:**
- User emails collected but not stored or transmitted
- Promise of 10% coupon unfulfilled (breach of trust, legal exposure)
- No newsletter subscription infrastructure in place

**Fix approach:**
- Connect frontend form to `POST /api/newsletter/subscribe`
- Validate email format, check for duplicates, verify LGPD consent
- Generate unique 10% coupon code for each subscriber
- Send coupon via transactional email (SendGrid/Mailgun)
- Store subscription data with timestamp and consent record in Supabase `newsletter_subscriptions` table

---

### Cart Only Counts, Never Processes

**Issue:** Cart system (`scripts.js` L926-1069) is a visual counter only. Stores product names as strings in localStorage, not structured cart items.

**Files:** `scripts.js` (cart counter), `cart.html` (page exists but non-functional), `backend/api/routes/cart.js` (exists)

**Impact:**
- "Add to Cart" increments counter but creates no cart data structure
- No product IDs, prices, quantities, or removal capability
- Cart page renders but has no items to display
- Checkout flow (`scripts.js` L4000+) expects cart items in backend format; none exist

**Fix approach:**
- Replace localStorage counter with structured cart object: `{ items: [{ id, productId, quantity, price, seller }], total, updatedAt }`
- Implement add/remove/increment/decrement operations with API sync
- POST to `POST /api/cart/items` after every change (debounced for performance)
- Update `cart.html` to render from API response, not hardcoded
- Implement cart abandonment recovery via email

---

### Product Page Not Dynamic

**Issue:** `product.html` is a static HTML file with hardcoded content. URL hash `#${productId}` never parsed or used for data rendering.

**Files:** `product.html` (420 lines static), `scripts.js` (no product detail rendering)

**Impact:**
- All product cards link to identical `product.html` with same content
- No dynamic product loading based on URL
- Impossible to view different product details

**Fix approach:**
- Implement `initProductDetail()` function that reads URL hash or query parameter
- Fetch product from `GET /api/products/:id` with fallback to hardcoded data
- Render product name, price, description, seller, reviews, availability
- Populate "Add to Cart" button with correct product ID
- Handle 404 case when product not found

---

### Wishlist Stored Locally Only

**Issue:** Wishlist persists only in localStorage (`scripts.js` L1202-1256) and never synced to backend.

**Files:** `scripts.js` (client-side wishlist operations only)

**Impact:**
- Wishlist data lost on browser clear, new device, incognito mode, or reinstall
- Seller cannot view customer wishlists or demand trends
- No insights for product recommendations

**Fix approach:**
- Sync wishlist to backend on every add/remove: `POST /api/wishlist/add`, `DELETE /api/wishlist/remove`
- Fetch user's wishlist from backend on login: `GET /api/wishlist`
- Maintain local cache for UI responsiveness, but backend as source of truth
- Include wishlist data in user export for LGPD compliance

---

## Security Issues

### XSS Vulnerability in Dynamic HTML Rendering

**Issue:** `escapeHTML()` function exists (`scripts.js` L7-13) but manual string concatenation in render functions creates risk if data source changes.

**Files:** `scripts.js` L824-867 (renderProducts), L869-907 (renderSellers), L910-950 (renderKits), L953-1000 (renderTestimonials), L1003-1030 (renderBlog)

**Impact:** If hardcoded data is replaced with user-generated content (reviews, comments, seller descriptions), malicious JavaScript could execute in product name, description, or comment fields.

**Example pattern:** `html += ` + '`' + `${p.comment}` + '`' + `` without `escapeHTML()` call.

**Fix approach:**
- Add Content Security Policy with `script-src 'self'` (already partial in meta tag, needs server header)
- Require `escapeHTML()` wrapper in all render functions for user-supplied fields
- Use DOMParser or document.createTextNode() for untrusted content instead of innerHTML
- Add input validation server-side before API returns data
- Test with OWASP XSS payloads: `<script>alert('xss')</script>`, `';alert('xss')//`, etc.

---

### localStorage Used for Auth Tokens

**Issue:** JWT tokens stored in `localStorage` (`scripts.js` L69-87, L74-87, L84-87) with no HttpOnly cookie fallback.

**Files:** `scripts.js` L42-96 (Api client with token management)

**Impact:**
- Any XSS vulnerability can steal auth tokens
- No automatic token expiration or rotation visible
- Token persists across browser close, increasing exposure window

**Fix approach:**
- Move token storage to HttpOnly, Secure, SameSite cookies set by backend
- Backend sets cookie on login: `Set-Cookie: ge_auth_token=...; HttpOnly; Secure; SameSite=Strict`
- Keep `localStorage` for public session ID only (non-sensitive)
- Implement refresh token rotation: issue new refresh token on each use with short lifetime
- Add token expiration: 15min access token, 7-day refresh token

---

### CSP Meta Tag vs Server Header Mismatch

**Issue:** CSP defined as `<meta>` tag in HTML (`index.html` L47-48) but weaker than server-side headers. Meta tag cannot express:
- `frame-ancestors 'none'` (prevents clickjacking)
- `Strict-Transport-Security` (HTTPS enforcement)
- `X-Content-Type-Options: nosniff`

**Files:** `index.html` (meta CSP), `privacy.html`, `terms.html`, `cart.html`, `product.html` (all have CSP meta)

**Impact:** CSP policy weaker than intended; browsers may not enforce all directives; vulnerabilities to MITM, clickjacking.

**Fix approach:**
- Add server-side CSP header: `Content-Security-Policy: default-src 'self'; script-src 'self' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-ancestors 'none'`
- Add `Strict-Transport-Security: max-age=31536000; includeSubDomains` header
- Add `X-Frame-Options: DENY` header as fallback
- Test with `report-uri` directive pointing to monitoring service
- Document required headers in production deployment guide

---

## Performance Bottlenecks

### scripts.js at 5893 Lines (Monolithic)

**Issue:** Single monolithic 131 KB file contains all functionality: data arrays, rendering, animations, form handling, checkout, API client.

**Files:** `scripts.js` (5893 lines source, 91 KB minified)

**Impact:**
- Long parsing and compilation time on first page load
- No code-splitting by feature or route
- Entire codebase loaded for landing page (checkout JS not needed)
- Hard to identify dead code or unused functions
- Difficult to test individual features

**Cause:** No build tool (webpack, esbuild); vanilla JS without module system.

**Fix approach:**
- Extract API client to separate module: `api.js`
- Extract form validation: `validators.js`
- Extract animations/scroll observers: `animations.js`
- Extract checkout flow: `checkout.js` (lazy-load on cart page only)
- Extract search/filter: `search.js`
- Keep core UI interactions in main script (~2000 lines)
- Use dynamic `import()` for route-specific code: `if (window.location.pathname === '/checkout.html') { import('./checkout.js'); }`

---

### styles.css at 7675 Lines (Bloated)

**Issue:** Single 114 KB CSS file (80 KB minified) with all styles, potential unused rules, no modularity.

**Files:** `styles.css` (7675 lines)

**Impact:**
- High CSS parsing and DOM tree recalculation time
- Unused CSS rules for cart, product, checkout pages load on homepage
- Difficult to refactor without breaking unknown dependencies
- No component-level CSS scoping

**Fix approach:**
- Inline critical CSS for above-the-fold content in `<head>` (already partial via preload)
- Async-load full stylesheet via `media="print" onload` pattern (already implemented)
- If bundler added: extract component CSS files, import per-component
- Use PurgeCSS with safe list to remove unused rules: `purgecss --content index.html --css styles.css`
- Consider CSS-in-JS for checkout page to load only needed styles

---

### No Consistent Image Optimization Strategy

**Issue:** Images use lazy loading but no consistent format strategy. `hero-sellers.png` is 174 KB; no AVIF/WebP for all images; responsive srcsets partial.

**Files:** `index.html` (hero slides L175-235), product grid rendering (`scripts.js` L824-867), seller avatars

**Impact:**
- Large downloads on mobile (hero image 174 KB blocks page rendering)
- Missing WebP/AVIF for modern browsers (30% size reduction possible)
- No responsive image sizes for tablet breakpoints

**Fix approach:**
- Serve WebP as primary format with PNG fallback via `<picture>` (already done for some)
- Add AVIF as first source: `<source type="image/avif" srcset="image.avif">`
- Generate responsive sizes: 640w (mobile), 960w (tablet), 1280w (desktop), 1920w (large)
- Compress hero images: target 50 KB max (hero-sellers 174 KB → 50 KB)
- Use next-gen compression: JPEG XL or HEIC if CDN supports
- Consider image CDN (Cloudflare Image Optimization, Imgix) for on-demand resizing

---

## Fragile Areas

### All Data Hardcoded in JavaScript Arrays

**Issue:** Products, sellers, kits, testimonials, blog posts are hardcoded arrays in `scripts.js` at start of file.

**Files:** `scripts.js` L7-125 (products), L128-133 (sellers), L136-164 (kits), L167-210 (testimonials), L213-238 (blogPosts)

**Why fragile:**
- Editing requires code changes and redeployment
- No schema validation; easy to introduce bad data
- No versioning or rollback mechanism
- A/B testing requires code branches
- New data requires source code review and test cycle

**Impact:** Cannot update product name, price, or description without deploying new code. Data changes take 10-30 minutes vs real-time with CMS.

**Safe modification:**
- Use API fallback pattern already present (`scripts.js` L1397-1430): try API first, fallback to hardcoded
- Implement `async function loadProductsFromAPI() { const response = await fetch('/api/products'); return response.ok ? response.json() : HARDCODED_PRODUCTS; }`
- Cache API response in localStorage with 1-hour TTL
- Show "Loading..." if API slow, use hardcoded while fetching

---

### Frontend/Backend Auth Token Mismatch

**Issue:** Backend expects `Authorization: Bearer <JWT>` header (`backend/lib/auth-middleware.js`) but frontend token handling unclear. No token refresh flow visible.

**Files:** `scripts.js` (Api client L42-96), `backend/lib/auth-middleware.js` (requireAuth)

**Why fragile:**
- If token not sent on request, 401 response silent fails
- No retry-with-refresh logic visible in frontend
- Refresh token storage not documented
- Token expiration time not synchronized frontend/backend

**Safe modification:**
- Implement auto-refresh in Api client: on 401 response, call `POST /api/auth/refresh` with refresh token
- If refresh fails, redirect to login page
- Add token expiration timestamp to localStorage
- Refresh token 5 min before expiry, not on every request (reduces API calls)
- Test: delete token in DevTools, verify auto-refresh works

---

### Product Card Click Handler Tight Coupling

**Issue:** Product cards clickable via `initProductCardClicks()` (`scripts.js` L4700+) with hardcoded link to `product.html#${productId}`.

**Files:** `scripts.js` (click handler), `index.html` (product card HTML), `product.html` (detail page)

**Why fragile:**
- If product ID format changes (string → number → UUID), links break
- If `product.html` URL changes to `/products/${id}`, all links broken
- No fallback if product.html deleted or moved
- No verification that product exists before linking

**Safe modification:**
- Validate product IDs exist in products array before linking
- Use consistent URL schema: `product.html?id=123` or `products/123.html`
- Add 404 page and redirect old URLs
- Test links with product IDs that don't exist (verify 404 behavior)
- Add link verification in CI: scan all href attributes, verify pages exist

---

## Missing Critical Features

### No Inventory Management

**Issue:** Products shown as available with no stock levels, no "out of stock" indicator.

**Files:** `scripts.js` (products array L7-125 has no stock field), `backend/api/routes/products.js` (no inventory endpoint)

**Impact:**
- Cannot prevent overselling (100 customers buy same 1 item)
- No visibility into popular items or low-stock alerts
- Seller cannot manage inventory

**Fix approach:**
- Add `stock: number` field to product schema (initialize to 999)
- Implement `GET /api/products/:id/stock` endpoint
- Show "out of stock" state and disable "Add to Cart" when stock = 0
- Decrement stock by quantity on successful order payment
- Re-increment stock on order cancellation or payment failure

---

### No Actual Payment Processing

**Issue:** Checkout form (`scripts.js` L4000-4400) collects card data (number, expiry, CVV) but `processPayment()` is stubbed.

**Files:** `scripts.js` L4050-4200 (form layout), `backend/api/routes/checkout.js` L247 (TODO: coupon integration comment)

**Impact:**
- Cannot process credit card payments
- No payment gateway integration (Appmax referenced but not used)
- Card data collected but discarded (false sense of functionality)
- Cannot charge customer or complete transaction

**Fix approach:**
- Integrate with Appmax (backend already has `backend/lib/appmax-client.js`) or Stripe
- Tokenize card via payment gateway before submitting: never send raw card to own server
- Implement `POST /api/checkout/tokenize-card` to call Appmax
- Call `POST /api/checkout/process-payment` with token and order details
- Add 3D Secure (3DS) challenge flow for fraud prevention
- Log all payment attempts and failures for audit trail
- Document PCI DSS compliance strategy (use payment processor tokens, never store card)

---

### No Order Tracking or History

**Issue:** No order history view, status updates, or shipment tracking for customer.

**Files:** `backend/api/routes/orders.js` (exists but unused), `backend/api/routes/shipping.js` (exists)

**Impact:**
- Customer cannot see order status after purchase
- No shipping notifications
- No tracking number or delivery estimate
- Customer must email support to ask order status

**Fix approach:**
- Create `/orders` page showing list of user's orders
- Implement `GET /api/orders` (list) and `GET /api/orders/:id` (detail)
- Display order status: pending → confirmed → shipped → delivered → returned
- Show tracking number and carrier with link to carrier's tracking page
- Send email notifications on each status change (use backend /api/webhooks)
- Add order details: items, total, address, payment method, tracking

---

### No Seller Management System

**Issue:** Sellers hardcoded in `scripts.js` L128-133. No way to register, list products, or view sales.

**Files:** `scripts.js` (4 hardcoded sellers), `backend/api/routes/sellers.js` (exists but unused)

**Impact:**
- Cannot add new sellers without code changes
- Sellers cannot manage inventory or see their sales
- No seller verification or ratings system
- All products appear as "GE Naturais" not individual sellers

**Fix approach:**
- Implement seller registration: `POST /api/sellers/register` with email, name, description, bank account
- Create seller dashboard: list their products, orders, revenue
- Implement seller product CRUD: `POST /api/sellers/products` (add), `PUT /api/sellers/products/:id` (edit), `DELETE /api/sellers/products/:id`
- Add seller rating/review system (separate from product reviews)
- Implement seller verification: admin approves before products visible

---

### No User Review System

**Issue:** Product ratings hardcoded in arrays. Users cannot submit reviews or ratings.

**Files:** `scripts.js` L7-125 (products with hardcoded rating and review count), `backend/api/routes/reviews.js` (exists)

**Impact:**
- Reviews static and unrealistic (always 4.5+ stars)
- No accumulation of social proof over time
- Cannot build community trust
- No customer feedback loop

**Fix approach:**
- Implement `POST /api/reviews` endpoint with LGPD consent checkbox
- Add review form to product detail page: rating (1-5 stars), title, comment
- Require customer to have purchased product (verify in orders table)
- Store reviews in Supabase `product_reviews` table
- Display latest reviews (5-10) on product detail
- Implement review moderation: hide until admin approves
- Add "helpful" voting: upvote/downvote reviews

---

## Scaling Limits

### Cart Fully Client-Side, No Backend Sync

**Current state:** Cart stored in localStorage only. Works for single browser session.

**Breaks at scale with:**
- Multiple devices (mobile cart != desktop cart)
- Browser clear or cache expiration
- Private/incognito mode
- Tab synchronization (2 tabs with different carts)
- Abandoned cart recovery (no way to remind user)

**Scaling path:**
- Move cart to Supabase `carts` and `cart_items` tables with user_id
- Sync every add/remove to backend within 2s (debounced)
- On login, merge abandoned client cart with server cart (highest quantity of each item)
- Implement cart recovery email: "You left X items in your cart 3 days ago" with one-click recover link
- Share cart across devices: sync in real-time via WebSocket or polling

---

### Newsletter Email Infrastructure Non-Existent

**Current state:** Form validates and shows success but emails never sent.

**Breaks at scale with:**
- Manual CSV export needed
- No way to send announcements to users
- Cannot segment users by interest or purchase history

**Scaling path:**
- Choose email service: SendGrid (50k/month free), Mailchimp (12k/month free), Brevo
- Implement double-opt-in: send verification link, store subscription only after click
- Build email templates: welcome, coupon, product recommendations, announcements
- Track metrics: open rate, click rate, unsubscribe rate
- Segment users: by purchase history (buyers vs browsers), by category interest
- Implement email frequency cap: max 1 email per week
- Add unsubscribe link in every email (LGPD requirement)

---

### Search Limited to 22 Hardcoded Items

**Current state:** `initSearchSuggestions()` (`scripts.js` L741-880) does prefix matching against hardcoded product/seller names.

**Breaks at scale with:**
- 100+ products (matching slow, UI cluttered)
- 1000+ products (search must paginate results)
- Typos (user searches "granolla" for "granola")
- Synonym search (search "oat" should find "aveia")

**Scaling path:**
- Implement `/api/search?q=query&limit=10&offset=0` endpoint with:
  - Fuzzy matching (Levenshtein distance or trigram similarity)
  - Ranking by relevance and popularity
  - Faceted filters: category, price range, seller, rating
  - Autocomplete suggestions from popular searches
- Add full-text search engine: Elasticsearch, Meilisearch, or Typesense
- Cache top 100 searches in Redis with daily reset
- A/B test: no results vs "did you mean?" suggestions

---

## Test Coverage Gaps

### No Automated Tests

**Issue:** No test files for JavaScript logic, CSS validation, or HTML semantics. One Playwright test file exists but minimal.

**Files:** `docs/homepage-cro.spec.js` (basic Playwright tests), but no Jest/Vitest setup

**Impact:**
- No regression detection when refactoring
- Difficult to onboard new developers
- Breaking changes slip into production
- No documented behavior expectations
- Manual testing only = 10x longer release cycle

**Priority (High) - Unit Tests:** Add tests for:
- `escapeHTML()` function with XSS payloads: `<script>`, `onerror=`, `javascript:`, `data:` URIs
- `Api` client: token refresh, 401 handling, fallback to hardcoded data
- `initSearchSuggestions()`: keyboard navigation (Up/Down/Enter), filtering, no results
- `initCartCounter()`: add item, remove item, persist to localStorage, restore on page load
- `initFilterPills()`: toggle active state, rerender product grid with filter

**Priority (Medium) - Integration Tests:** Add tests for:
- Checkout flow: add item to cart → add address → select shipping → submit payment
- Newsletter signup: success message, duplicate email rejection, invalid email
- Product page: load detail, add to cart, navigate back

---

## Dependencies at Risk

### No Build/Bundler, Dependency Management Unclear

**Issue:** No `package.json` in root. Frontend dependencies via CDN. Backend dependencies not tracked in git.

**Files:** `index.html` L38-41 (Google Fonts CDN), `backend/package.json` (if exists, not visible)

**Risk:**
- Google Fonts CDN failure → typography breaks, page render blocked
- GA4 script timeout → page hangs waiting for analytics to load
- Backend dependencies unpinned → breaking changes on npm install
- No lock file → inconsistent deployments

**Migration plan:**
- Frontend: inline critical Google Fonts subset (pt-BR chars only), async-load full fonts
- Frontend: lazy-load GA4 after page interactive (use `requestIdleCallback`)
- Backend: create `package-lock.json`, commit to git, npm ci in production
- Frontend: if adding bundler, use npm/yarn with lockfile

---

### Backend Uses Unversioned Supabase Client

**Issue:** `backend/lib/supabase.js` initializes Supabase client but no version pinned.

**Files:** `backend/lib/supabase.js` (package version unknown)

**Risk:**
- Breaking changes in Supabase API between major versions
- Type definitions may drift from runtime behavior
- Security patches not applied automatically

**Fix approach:**
- Pin Supabase version in `backend/package.json`: `"@supabase/supabase-js": "^2.39.0"` (use major.minor.patch)
- Document migration path for major version upgrades
- Use TypeScript for type safety (prevent runtime errors)
- Test Supabase upgrade in staging before production

---

## Compliance & Legal Issues

### LGPD Compliance Incomplete

**Issue:** Cookie banner and privacy policy in place, but enforcement gaps:
- GA4 loads even if user rejects cookies (script uncommented loads regardless)
- Newsletter form collects email without explicit LGPD consent checkbox
- No data export mechanism for users
- No data deletion mechanism with 30-day grace period

**Files:** `index.html` (cookie banner markup), `scripts.js` (banner logic), `privacy.html` (policy), `terms.html`

**Impact:** Potential LGPD fines for non-compliance. Brazilian regulator ANPD can fine up to 2% revenue per violation.

**Fix approach:**
- Defer GA4 script loading until user accepts cookies
- Add explicit LGPD consent checkbox in newsletter form (separate from cookie banner)
- Implement `GET /api/user/data-export` endpoint: returns user data as JSON in 15 days
- Implement `DELETE /api/user/account` endpoint: marks account deleted, purges after 30 days
- Log all data processing with timestamps and user consent for audit trail
- Create data processing agreement with Supabase and email provider
- Update Privacy Policy with: data types collected, retention periods, user rights, contact for data requests

---

### No HTTPS Redirect

**Issue:** No automatic redirect from `http://` to `https://` at server level.

**Files:** Deployment configuration (not in codebase)

**Impact:** Cookies and auth tokens vulnerable to MITM attacks if user visits `http://` URL.

**Fix approach:**
- Add server-side redirect (first priority):
  - Apache: `RewriteEngine On; RewriteCond %{HTTPS} off; RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]`
  - Nginx: `if ($scheme != "https") { return 301 https://$server_name$request_uri; }`
  - Vercel: set in `vercel.json` with `headers` rule
- Set `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` header
- Use HSTS preload list for additional protection (https://hstspreload.org/)
- Test with cURL: `curl -i http://genaturais.com.br/` → verify 301 redirect

---

## Summary Table

| Category | Severity | Count | Examples |
|----------|----------|-------|----------|
| **Tech Debt** | High | 3 | GA4 placeholder, newsletter no-op, cart counter-only |
| **Security** | High | 3 | XSS in render, localStorage tokens, weak CSP |
| **Performance** | Medium | 3 | 5.9K lines scripts.js, 7.6K lines styles.css, unoptimized images |
| **Fragile** | Medium | 3 | Hardcoded data arrays, auth mismatch, product click handler |
| **Missing Features** | High | 6 | Inventory, payment processing, order tracking, sellers, reviews, real search |
| **Scaling** | Medium | 3 | Client-side cart, newsletter bottleneck, hardcoded search |
| **Tests** | High | 1 | No unit or integration tests |
| **Compliance** | Medium | 2 | Incomplete LGPD, no HTTPS redirect |

---

*Concerns audit: 2026-03-14*
