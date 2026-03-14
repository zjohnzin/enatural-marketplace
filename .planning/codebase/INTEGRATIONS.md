# External Integrations

**Analysis Date:** 2026-03-14

## APIs & External Services

**E-Commerce Platform:**
- **Yampi** - Product catalog and order management
  - SDK/Client: Custom wrapper at `backend/lib/yampi-client.js`
  - Base URL: `https://api.dooki.com.br/v2/{merchantAlias}`
  - Auth: `YAMPI_MERCHANT_ALIAS`, `YAMPI_USER_TOKEN`, `YAMPI_USER_SECRET_KEY` headers
  - Integration: Product sync, order creation, inventory management

**Payment Gateway:**
- **Appmax** - Payment processing
  - SDK/Client: Custom wrapper at `backend/lib/appmax-client.js`
  - Sandbox: `https://homolog.sandboxappmax.com.br/api/v3`
  - Production: `https://admin.appmax.com.br/api/v3`
  - Auth: `access-token` injected in request body
  - Env vars: `APPMAX_ACCESS_TOKEN` (prod), `APPMAX_SANDBOX_TOKEN` (dev)
  - Flow: Create Customer → Create Order → Process Payment

**Address/Shipping Lookup:**
- **ViaCEP** - Brazilian postal code lookup
  - Endpoint: `https://viacep.com.br/ws/{cep}/json/`
  - Purpose: Auto-fill address fields from ZIP code
  - Usage: Frontend and backend shipping calculation
  - No auth required

**Analytics & Tracking:**
- **Google Analytics 4** - Traffic and behavior tracking
  - Script: `https://www.googletagmanager.com/gtag/js`
  - Measurement ID placeholder: `G-XXXXXXXXXX` (commented out in `index.html`)
  - CSP allows: `www.googletagmanager.com`, `www.google-analytics.com`
  - Status: Configured but measurement ID not populated

**Social:**
- **Instagram** - Brand presence link
  - Profile: `https://www.instagram.com/enatural_br/`
  - Integration: Linked in footer and JSON-LD structured data

**Communication:**
- **WhatsApp** - Customer support
  - Number: `5561982306759`
  - Integration: WhatsApp float button in `index.html` (lines 839-899)
  - Link format: `https://wa.me/5561982306759?text=[encoded message]`
  - Feature: Tooltip with service list, keyboard accessible

## Data Storage

**Databases:**
- **Supabase PostgreSQL**
  - Connection: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
  - Client: `@supabase/supabase-js` 2.39.0
  - Purpose: User profiles, orders, cart, wishlist, reviews, blog, newsletters, loyalty
  - Usage pattern:
    - Public client at `backend/lib/supabase.js` (anon key, respects Row Level Security)
    - Admin client for webhooks and server operations (service role key)
  - Tables referenced: `profiles`, `webhook_logs`, and route-specific tables

**File Storage:**
- **Local filesystem only** - Images served from `img/` directory
- **Image assets:** Product photos, hero banner, category icons, logo
- **Formats:** PNG, WebP, SVG (responsive images with multiple sizes)

**Caching:**
- **Browser localStorage** - Client-side state
  - Session ID: `SESSION_KEY`
  - Auth tokens: `TOKEN_KEY`, `REFRESH_KEY`
  - User profile: `USER_KEY`
  - Cart items: `CART_STORAGE_KEY`
  - Wishlist IDs: `WISHLIST_STORAGE_KEY`
  - LGPD cookie consent: `'rejected'` flag
  - Pattern: Graceful degradation if storage unavailable

## Authentication & Identity

**Auth Provider:**
- **Supabase Auth** - User authentication and JWT tokens
  - Implementation: Server-side via `backend/api/routes/auth.js`
  - Endpoints:
    - `POST /api/auth/register` - Create new user account with email/password and CPF
    - `POST /api/auth/login` - Sign in and get access/refresh tokens
    - `POST /api/auth/refresh` - Refresh expired access tokens
    - `POST /api/auth/logout` - Revoke session
    - `GET /api/auth/profile` - Fetch authenticated user profile
  - Validation: Joi schemas at `backend/lib/validators.js`
  - Middleware: `requireAuth` at `backend/lib/auth-middleware.js` enforces JWT
  - Token structure: JWT with user ID and claims, stored in localStorage
  - Refresh flow: Auto-retry failed requests once if refresh succeeds

**User Data Collected:**
- Email, password hash, full name, CPF, phone number
- Stored in `profiles` table with RLS policies

## Monitoring & Observability

**Error Tracking:**
- **None detected** - No Sentry, Datadog, or third-party error service

**Logs:**
- **Supabase webhook_logs table** - Audit trail of all webhook events
  - Captured in `backend/lib/webhook-validator.js`
  - Records webhook source, payload, timestamp, validation status

**Server-side Logging:**
- Console logs via `console.log()`, `console.error()`, `console.warn()`
- Prefixed with module name: `[auth/register]`, `[webhook]`, etc.
- No centralized log aggregation

## CI/CD & Deployment

**Hosting:**
- **Vercel Serverless Functions** - Backend API (`/api/*`)
- **Static hosting** - Frontend (Vercel, or any CDN/static host)
- Both at `https://genaturais.com.br` (configured via Open Graph and JSON-LD)

**CI Pipeline:**
- **Lighthouse CI** - Performance and accessibility checks
  - Config: `.lighthouserc.json`
  - Targets: Performance >= 85%, Accessibility >= 90%
  - Runs against: `index.html`, `product.html`, `cart.html`
  - Upload target: Temporary public storage

**Deployment Tool:**
- **Vercel CLI** - Local development server (`vercel dev`) and deployment

## Environment Configuration

**Required env vars (backend):**
- `NODE_ENV` - `development` or `production`
- `FRONTEND_URL` - Client origin (for CORS)
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_ANON_KEY` - Public key for RLS-enforced queries
- `SUPABASE_SERVICE_ROLE_KEY` - Admin key for server-side operations
- `YAMPI_MERCHANT_ALIAS` - Yampi merchant identifier
- `YAMPI_USER_TOKEN` - Yampi API token
- `YAMPI_USER_SECRET_KEY` - Yampi API secret
- `YAMPI_WEBHOOK_SECRET` - HMAC secret for webhook validation
- `APPMAX_ACCESS_TOKEN` - Production payment gateway token
- `APPMAX_SANDBOX_TOKEN` - Sandbox payment gateway token
- `APPMAX_API_URL` - Production payment URL
- `APPMAX_SANDBOX_URL` - Sandbox payment URL
- `JWT_SECRET` - Secret for session JWT signing
- `JWT_EXPIRES_IN` - Token expiry (e.g., `7d`)

**Secrets location:**
- `.env` file (development)
- `.env.local` file (local override)
- Vercel project settings (production environment variables)

## Webhooks & Callbacks

**Incoming Webhooks:**
- **Yampi webhooks** - Order events
  - Validation: HMAC-SHA256 signature in `X-Yampi-Hmac-SHA256` header
  - Validator: `backend/lib/webhook-validator.js` → `validateYampiWebhook()`
  - Handler: `backend/api/routes/webhooks.js`
  - Events: Order creation, payment status, fulfillment updates

- **Appmax webhooks** - Payment events
  - Validation: Appmax-specific signature scheme
  - Validator: `backend/lib/webhook-validator.js` → `validateAppmaxWebhook()`
  - Events: Payment confirmation, failure, refunds

- **Supabase webhooks** - Database events (if configured)
  - Logs to `webhook_logs` table for audit trail

**Outgoing Webhooks:**
- None detected in codebase

## Rate Limiting & Security

**API Rate Limiting:**
- Global: 100 requests per minute per IP (via `express-rate-limit`)
- Applied at `backend/api/index.js`

**CORS Configuration:**
- Production: Restricted to `FRONTEND_URL`
- Development: Allows `localhost:3000`, `localhost:8000`, and `FRONTEND_URL`
- Methods allowed: GET, POST, PUT, PATCH, DELETE, OPTIONS
- Credentials: Enabled
- Preflight cache: 24 hours

**Content Security Policy:**
- `default-src 'self'`
- `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com`
- `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`
- `font-src 'self' https://fonts.gstatic.com`
- `img-src 'self' data: https:`
- `connect-src 'self' https://www.google-analytics.com`

**Security Headers:**
- `helmet` library enforces X-Content-Type-Options, X-Frame-Options, etc.
- Referrer policy: `strict-origin-when-cross-origin`

## Fonts & Design Assets

**Web Fonts:**
- **Google Fonts** - `https://fonts.googleapis.com`
  - DM Serif Display (headings, 400)
  - Outfit (body, 300/400/500/600/700)
  - Preconnect: `https://fonts.gstatic.com`

---

*Integration audit: 2026-03-14*
