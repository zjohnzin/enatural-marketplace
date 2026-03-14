# Architecture

**Analysis Date:** 2026-03-14

## Pattern Overview

**Overall:** Hybrid Static + Serverless API

This codebase uses a **client-server split architecture** with a static frontend layer that communicates asynchronously with a Vercel-deployed Express backend. The frontend is vanilla JavaScript (no framework) with component-level rendering via template literals. The backend is a modular Express.js API organized by domain (auth, products, cart, checkout, etc.).

**Key Characteristics:**
- Frontend: Static HTML5 with vanilla ES6+ JavaScript — no build tools, no module bundler
- Backend: Express.js running on Vercel Serverless Functions with middleware-based request handling
- Data Storage: Supabase PostgreSQL for persistence, localStorage for client-side state
- API Communication: REST endpoints with JWT auth, session tracking, and graceful fallback to static data
- Rendering: Client-side data-driven rendering via template literals and IntersectionObserver for animations

---

## Layers

**Presentation Layer (Frontend):**
- **Purpose:** User-facing HTML, styling, and interaction logic
- **Location:** Root directory (`index.html`, `product.html`, `cart.html`, `privacy.html`, `terms.html`, `404.html`)
- **Contains:** Semantic HTML structure, responsive CSS, interactive JavaScript
- **Depends on:** `scripts.js`, `styles.css`, images in `img/`, API (via Api client)
- **Used by:** End users via browsers

**Styling & Design System:**
- **Purpose:** Centralized design tokens (colors, typography, spacing, shadows) and component styles
- **Location:** `styles.css` (~7,675 lines)
- **Contains:** CSS custom properties (`:root`), BEM-namespaced component styles, animations, responsive breakpoints
- **Depends on:** Google Fonts (DM Serif Display, Outfit)
- **Used by:** All HTML pages

**Client Logic Layer:**
- **Purpose:** Data fetching, rendering, state management, and user interactions
- **Location:** `scripts.js` (~5,893 lines)
- **Contains:** API client, rendering functions, event handlers, form validation, cart/wishlist logic, animations
- **Depends on:** DOM (via `document.*`), localStorage, Api client, image assets
- **Used by:** All HTML pages via `<script src="scripts.js"></script>`

**API Client:**
- **Purpose:** Centralized abstraction for all backend communication
- **Location:** `scripts.js`, lines 42–392 (the `Api` IIFE)
- **Contains:** Request wrapper with JWT auth, session ID generation, token refresh, error normalization
- **Depends on:** Fetch API, localStorage for token/session storage
- **Used by:** All frontend modules (auth, products, cart, orders, reviews, etc.)

**Backend API Layer (Express.js):**
- **Purpose:** REST endpoints for user authentication, product data, cart/checkout, orders, and admin operations
- **Location:** `backend/api/` directory
- **Contains:** Route handlers organized by domain
- **Depends on:** Supabase (PostgreSQL), external payment gateways (tokenized), email service
- **Used by:** Frontend via REST calls

**Route Handlers (Backend):**
- **Auth:** `backend/api/routes/auth.js` — registration, login, logout, profile, password reset (Supabase Auth)
- **Products:** `backend/api/routes/products.js` — list, search, detail, SKUs
- **Cart:** `backend/api/routes/cart.js` — add/remove/update items, cart merge
- **Checkout:** `backend/api/routes/checkout.js` — shipping calculation, payment processing
- **Orders:** `backend/api/routes/orders.js` — list, detail, cancel, tracking
- **Sellers:** `backend/api/routes/sellers.js` — seller management and seller dashboard
- **Categories:** `backend/api/routes/categories.js` — category listing and filtering
- **Reviews:** `backend/api/routes/reviews.js` — product reviews and ratings
- **Wishlist:** `backend/api/routes/wishlist.js` — add/remove favorite products
- **Newsletter:** `backend/api/routes/newsletter.js` — subscription management
- **Admin:** `backend/api/routes/admin.js` — seller approval, order management
- **Blog:** `backend/api/routes/blog.js` — blog posts and categories
- **Loyalty:** `backend/api/routes/loyalty.js` — loyalty points and rewards

**Middleware (Backend):**
- **Purpose:** Cross-cutting concerns (auth, validation, error handling)
- **Location:** `backend/lib/`
- **Contains:** `auth-middleware.js` (JWT verification), validators, Supabase client initialization
- **Depends on:** Supabase Admin SDK, Express
- **Used by:** All route handlers

**Data Access Layer (Backend):**
- **Purpose:** Database connectivity and ORM/query abstraction
- **Location:** Supabase PostgreSQL + Supabase JS SDK in `backend/lib/`
- **Contains:** Row-level security policies, database triggers, migrations in `backend/supabase/migrations/`
- **Depends on:** PostgreSQL, Supabase Auth
- **Used by:** All backend route handlers

---

## Data Flow

**User Registration & Login:**

1. User submits email/password in frontend form
2. Frontend calls `Api.auth.register()` or `Api.auth.login()`
3. Request routed to `POST /api/auth/register` or `POST /api/auth/login`
4. Backend validates input, calls Supabase Auth API
5. Backend creates/updates user profile in `profiles` table (via DB trigger)
6. Backend returns JWT token + refresh token + user object
7. Frontend stores tokens in localStorage and updates `Api.getUser()`
8. CustomEvent `ge:auth-changed` dispatched to notify UI
9. Navbar and auth-protected features re-render based on user state

**Product Discovery & Filtering:**

1. Frontend renders skeleton placeholders initially
2. `renderProducts()` called on DOMContentLoaded
3. If API available: `Api.products.list()` fetches from backend; if offline: fallback to static `products` array
4. Filter pills trigger `filterProducts()` which matches against `goals` or `tags`
5. Search autocomplete via `initSearchSuggestions()` queries `/api/products/search`
6. Matched products re-render via template literals into product grid
7. Scroll animations triggered by IntersectionObserver (add `.visible` class on scroll)

**Add to Cart:**

1. User clicks "Adicionar ao Carrinho" on product card or detail page
2. `addProductToCart()` reads from localStorage (`ge_naturais_cart_items`)
3. Item added/updated in-memory array, persisted back to localStorage
4. Cart count badge increments and animates
5. Optional: if user logged in, `Api.cart.addItem()` syncs to backend cart
6. Toast notification shows success

**Checkout & Payment:**

1. User navigates to `cart.html`
2. `initCartPage()` loads cart items from localStorage
3. `initCheckout()` handles:
   - Address form with CEP lookup (viaCEP API)
   - Shipping rate calculation via `Api.checkout.calculateShipping()`
   - Payment form (card tokenization or PIX via Stripe/provider)
   - Order creation via `Api.checkout.processPayment()`
4. Backend validates payment, creates order in database, triggers confirmation email
5. Frontend receives order ID, shows success screen with order number

**State Management:**

- **Client-side:** localStorage keys (`ge_naturais_cart_items`, `ge_naturais_token`, `ge_naturais_user`, `ge_naturais_session_id`)
- **Server-side:** PostgreSQL via Supabase (users, profiles, products, orders, cart, wishlist)
- **Session tracking:** Anonymous users assigned UUID in `Api.getSessionId()` for cart/order correlation

---

## Key Abstractions

**Api Client (scripts.js, lines 42–392):**
- **Purpose:** Centralized fetch wrapper with JWT auth, token refresh, error normalization
- **Pattern:** Module pattern IIFE returning public methods (get, post, put, del) and domain-specific namespaces
- **Usage Examples:**
  - `Api.auth.login({ email, password })`
  - `Api.products.list({ limit: 20 })`
  - `Api.cart.addItem({ product_id, quantity, price, product_name })`
  - `Api.orders.detail(orderId)`
- **Error Handling:** Throws normalized error object `{ status, error, message }` with automatic 401 refresh retry

**Rendering Functions (scripts.js):**
- **Purpose:** Convert data arrays to HTML strings
- **Pattern:** Named functions returning `innerHTML` template literal strings
- **Examples:**
  - `renderProducts()` — iterates `products` array, generates HTML for `.products-grid`
  - `renderSellers()` — iterates `sellers` array, generates HTML for `.sellers-grid`
  - `renderTestimonials()` — iterates `testimonials` array with carousel behavior
  - `renderBlogPreview()` — iterates `blogPosts` array
- **Technique:** BEM-namespaced CSS classes, inline styles where necessary, lazy loading via `data-src`

**Scroll Animation System (scripts.js, lines 989–1010):**
- **Purpose:** Fade-in animations on scroll using IntersectionObserver
- **Pattern:** `initScrollAnimations()` observes all `.fade-in` elements, adds `.visible` class when in viewport
- **CSS:** Corresponding `.fade-in` and `.fade-in.visible` styles in `styles.css`
- **Performance:** Single observer instance watching multiple elements

**Cart Sync (scripts.js, lines 1959–2262):**
- **Purpose:** Dual-persistence model (localStorage + API)
- **Pattern:** CartSync IIFE manages local cart, provides `push()`, `read()`, `merge()` methods
- **Behavior:**
  - If user offline: cart stored in localStorage only
  - If user online/logged in: `Api.cart` methods sync to backend
  - On login: `CartSync.merge()` called to merge local cart with server cart

**Wishlist System (scripts.js, lines 1810–1887):**
- **Purpose:** Favorite product tracking (client-side + optional API)
- **Pattern:** `wishlistRead()`, `wishlistWrite()` for localStorage; `initWishlist()` for UI
- **Storage:** localStorage key `ge_naturais_wishlist` stores product IDs as JSON array
- **UI:** `.product-card__wishlist` buttons show filled/empty heart based on state

**Form Validation (backend/lib/):**
- **Purpose:** Schema-based input validation for all POST/PUT endpoints
- **Pattern:** Validator middleware using schema definitions
- **Examples:** Email format, password strength, CPF validation, address format

---

## Entry Points

**Frontend (index.html):**
- **Location:** `index.html`
- **Triggers:** Browser load of `https://genaturais.com.br/`
- **Responsibilities:**
  - Semantic HTML structure (15+ sections: hero, trust bar, categories, products, sellers, testimonials, FAQ, newsletter)
  - Meta tags (SEO, Open Graph, security CSP)
  - JSON-LD structured data (Organization + WebSite schema)
  - Loads `styles.css` and `scripts.js`
  - Contains DOM anchors for all dynamic rendering (`#productsGrid`, `#sellersGrid`, etc.)

**Product Detail Page (product.html):**
- **Location:** `product.html`
- **Triggers:** User clicks product card or navigates to `product.html#1` (product ID in hash)
- **Responsibilities:**
  - Fetches product detail via `initProductPage()` (looks up hash in fallback `products` array or API)
  - Renders images, specs, reviews, related products
  - Manages add-to-cart interaction
  - Handles sticky CTA bar on scroll

**Cart Page (cart.html):**
- **Location:** `cart.html`
- **Triggers:** User navigates from product or clicks cart icon
- **Responsibilities:**
  - Calls `initCartPage()` to render cart items from localStorage
  - Shows order summary, quantity controls, remove buttons
  - Calls `initCheckout()` for address + payment flow

**API Server (backend/api/index.js):**
- **Location:** `backend/api/index.js`
- **Triggers:** HTTP requests to `https://genaturais.vercel.app/api/*`
- **Responsibilities:**
  - Express app setup (CORS, helmet, rate limiting, JSON parsing)
  - Health check endpoint (`GET /api/health`)
  - Route registration for all domains
  - Global error handling and logging

**DOMContentLoaded Event Handler (scripts.js, lines 5859–5892):**
- **Purpose:** Initialize all client-side modules
- **Sequence:**
  1. Register service worker
  2. Show skeleton loaders
  3. Set up scroll animations
  4. Initialize navbar, FAQ, search
  5. Render products, sellers, kits, testimonials, blog
  6. Set up cart, checkout, wishlist, auth
  7. Additional features (WhatsApp, newsletter, cookie banner)

---

## Error Handling

**Strategy:** Graceful degradation with fallback to static data

**Patterns:**

1. **API Failure → Static Data Fallback:**
   - If `Api.products.list()` fails, use hardcoded `products` array (lines 395–800+)
   - Toast notification shows "Usando dados locais" or similar
   - User experience unbroken but data may be outdated

2. **Network Error Normalization (Api client):**
   ```javascript
   // Lines 168–176: If fetch fails, throw normalized error
   catch (err) {
     if (err.status) throw err; // already formatted
     console.error('[Api.request]', path, err);
     throw {
       status: 0,
       error: 'network_error',
       message: 'Erro de conexao. Verifique sua internet.',
     };
   }
   ```

3. **401 Unauthorized → Token Refresh:**
   - On 401, automatically call `refreshAccessToken()`
   - Retry failed request once if refresh succeeds
   - If refresh fails, clear auth and dispatch `ge:auth-expired` event
   - User redirected to login

4. **Form Validation Errors:**
   - Backend returns 400 with `{ error, message }` object
   - Frontend catches in try/catch, displays message in toast or inline on form

5. **Toast Notifications:**
   - `showToast(message, icon, type)` creates temporary pop-up notification
   - Types: 'success', 'warning', 'error'
   - Auto-dismisses after 3s or on user interaction

---

## Cross-Cutting Concerns

**Logging:**
- **Approach:** Console.error() for API errors, Service Worker registration
- **Pattern:** `[Module]` prefix in logs (e.g., `[Api.request]`, `[SW]`)
- **Backend:** Express logger middleware (helmet, rate-limit headers)

**Validation:**
- **Frontend:** Basic HTML5 form validation + regex patterns (email, phone, CPF)
- **Backend:** Schema-based validation in `backend/lib/validators.js`
- **Pattern:** Validate before API call, catch errors, display user-friendly message

**Authentication:**
- **Frontend:** JWT stored in localStorage, attached to all API requests via Authorization header
- **Backend:** `requireAuth` middleware checks JWT signature, returns 401 if invalid
- **Session Tracking:** Anonymous users assigned UUID in localStorage (`ge_naturais_session_id`)

**Rate Limiting:**
- **Backend (global):** 100 requests/minute per IP
- **Backend (auth):** 5 login attempts per 15 minutes per email
- **Pattern:** Express rate-limit middleware returns 429 if exceeded

**Security (CSP, CORS, Headers):**
- **CSP (Content-Security-Policy):** Inline meta tag in HTML head, allows Google Fonts + Analytics
- **CORS:** Express cors() middleware restricted to frontend URL in production
- **Headers:** Helmet.js adds X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security

**Accessibility:**
- **Pattern:** ARIA labels on icon buttons, role attributes on semantic regions
- **Animation Respect:** `prefers-reduced-motion` media query disables animations for users who opt out
- **Keyboard Navigation:** Focus management, arrow keys in search suggestions, Enter/Space for buttons
- **Screen Readers:** `aria-live="polite"` on cart badge updates, alt text on images, semantic HTML

---

*Architecture analysis: 2026-03-14*
