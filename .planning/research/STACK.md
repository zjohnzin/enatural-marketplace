# Technology Stack

**Project:** eNatural Marketplace (GE Naturais) -- Headless E-commerce with Yampi
**Researched:** 2026-03-14
**Overall confidence:** HIGH

---

## Executive Summary

This stack is designed for a single mission: convert paid mobile traffic into nutraceutical sales at the highest rate possible. Every choice prioritizes page speed (sub-2s LCP from Brazilian mobile networks), SEO for product pages, reliable conversion tracking across Meta/Google/TikTok, and tight integration with Yampi as the headless backend.

The core decision is **Next.js 16 on Vercel Pro** -- it is the only framework where SSG/ISR, image optimization, server-side tracking routes, and edge deployment work together without configuration friction. The Yampi API (REST, `api.dooki.com.br/v2`) has no official JS/TS SDK, so we build a thin typed wrapper. Styling stays with **Tailwind CSS v4** to preserve development speed while honoring the existing "Organic Editorial Minimalism" design tokens. State management is **Zustand** (1KB, perfect for cart state). Tracking is a unified data layer pushing to GTM server-side container for all three ad platforms plus direct CAPI calls from Next.js Route Handlers.

---

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| **Next.js** | 16.1 (stable) | Full-stack React framework | SSG/ISR for product pages (SEO), React Server Components reduce JS bundle 40-60%, built-in Image optimization, Route Handlers for server-side tracking, Turbopack stable for fast DX. Next.js 16 is current stable (Dec 2025 release). | HIGH |
| **React** | 19.2 | UI library | Ships with Next.js 16. Server Components, Suspense, View Transitions for smooth page navigation. | HIGH |
| **TypeScript** | 5.x | Type safety | Yampi API has no JS SDK -- we need typed interfaces for all API responses. TypeScript catches integration bugs at compile time. Non-negotiable for API-heavy headless projects. | HIGH |

**Why Next.js over alternatives:**
- **Not Astro:** Astro is faster for static-only sites, but eNatural needs client-side interactivity (cart, filters, search, popups, countdown timers). Astro's island architecture makes cart state across islands painful.
- **Not Remix/React Router:** Weaker ISR story. Product pages need static generation with on-demand revalidation via Yampi webhooks -- Next.js ISR is purpose-built for this.
- **Not plain React SPA:** No SSR/SSG = no SEO for product pages. Google indexes SPAs poorly for e-commerce. Fatal for organic traffic growth (v2 roadmap).
- **Not Nuxt/Vue:** React ecosystem is larger, more e-commerce patterns available, better Next.js + Vercel integration.

### Styling

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| **Tailwind CSS** | 4.2 | Utility-first CSS | Ground-up rewrite: 5x faster full builds, 100x+ faster incremental. CSS-first config (no `tailwind.config.js`). Design tokens map directly to existing CSS custom properties (`--green-*`, `--earth-*`). BEM naming from current codebase transitions cleanly to Tailwind utility classes. | HIGH |
| **tailwind-merge** | latest | Class conflict resolution | Prevents duplicate/conflicting Tailwind classes in dynamic components. Essential when building reusable product cards with conditional styles. | HIGH |
| **clsx** | latest | Conditional classnames | Lightweight (< 1KB). Cleanly handles conditional classes for active states, variants, responsive overrides. | HIGH |

**Why Tailwind over keeping vanilla CSS:**
- Current `styles.css` is 2730+ lines and growing. Tailwind eliminates the dead CSS problem and co-locates styles with components.
- Design tokens from `:root` custom properties map directly to Tailwind's `@theme` directive in v4.
- The existing fonts (DM Serif Display + Outfit) and color palette (green scale, earth tones, terracotta) are preserved via Tailwind theme config.

**Why NOT component libraries (shadcn/ui, Chakra, MUI):**
- The "Organic Editorial Minimalism" aesthetic is custom and distinctive. Pre-built component libraries impose their own design language that would need heavy overriding.
- For a conversion-focused store, every pixel is intentional. Component libraries add abstraction between design intent and rendered output.

### State Management

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| **Zustand** | 5.x | Client-side global state | ~1KB bundle. Perfect for cart state (items, quantities), UI state (mobile menu, modals, search). No providers needed -- works with RSC architecture. localStorage persistence middleware for cart across sessions. | HIGH |

**Why NOT Redux:** Overkill. This is a storefront, not a complex app. Cart + UI state is the entire client state surface.
**Why NOT React Context alone:** Re-renders entire tree on state change. Cart updates would cause unnecessary re-renders across the product grid.
**Why NOT Jotai:** Slightly more complex mental model for the cart use case. Zustand's store pattern maps better to e-commerce cart operations.

### Data Fetching

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| **Native fetch (RSC)** | -- | Server-side data fetching | React Server Components fetch Yampi API data on the server. No client JS shipped for product listing/detail pages. Next.js extends fetch with automatic caching and revalidation. | HIGH |
| **SWR** | 2.x | Client-side data fetching | For client-interactive features: search autocomplete, cart sync, real-time stock checks. 4.2KB (3x smaller than TanStack Query). First-party Vercel library, seamless Next.js integration. Stale-while-revalidate pattern keeps UI responsive. | HIGH |

**Why SWR over TanStack Query:** SWR is 3x smaller (4.2KB vs ~13KB). For a conversion-focused store where every KB matters for mobile LCP, this difference is significant. Our data fetching needs are straightforward (product lists, single product, cart, search) -- we don't need TanStack's mutation lifecycle hooks or DevTools. SWR is a first-party recommendation in the Next.js ecosystem.

### Yampi API Integration

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| **Custom Yampi SDK (typed wrapper)** | -- | API client layer | Yampi has NO official JS/TS SDK (only PHP). We build a thin typed wrapper around their REST API v2 at `https://api.dooki.com.br/v2/{alias}`. TypeScript interfaces for all response shapes. Centralized auth headers, error handling, pagination helpers. | HIGH |
| **Zod** | 3.x | Runtime API validation | Validates Yampi API responses at runtime. Catches API shape changes before they break the UI. Generates TypeScript types from schemas. | MEDIUM |

#### Yampi API Technical Details (verified from docs.yampi.com.br)

**Base URL:** `https://api.dooki.com.br/v2/{merchantAlias}`
- Each store has a unique alias (the store name)
- Content-Type: `application/json` required on all requests

**Authentication:**
- User Token + Secret Key (header-based)
- JWT via email/password login
- Credentials found in Yampi Dashboard > Account > "Credenciais de API" tab

**Key Endpoints:**
| Resource | Endpoint Pattern | Notes |
|----------|-----------------|-------|
| Products | `GET /catalog/products` | Supports `?include=skus,images` for nested data |
| Categories | `GET /catalog/categories` | Includes category products and banners |
| Single Product | `GET /catalog/products/{id}` | Use `?include=skus.prices.installments` for full pricing |
| Collections | `GET /catalog/collections` | Product groupings |
| Brands | `GET /catalog/brands` | Brand listings |
| Stock | via SKU includes | Stock data lives on SKU objects |
| Checkout Config | `GET /config/checkout` | Checkout settings and redirect URLs |
| Webhooks | `POST /webhooks` | Event subscriptions for order status changes |
| Promotions | `GET /promotions` | Active discounts, coupons |

**Pagination:**
- Default: 10 results per page
- Configurable via `limit` parameter (max 100)
- Response includes `meta.pagination` with total, current page, total pages, links

**Caching:**
- GET requests cached 30 minutes by default
- Bypass with `?skipCache=true`
- ISR revalidation should use `skipCache=true` for fresh data

**Includes System:**
- Single: `?include=skus`
- Multiple: `?include=skus,images`
- Nested: `?include=skus.prices.installments`

**Checkout Integration (critical):**
- Yampi Checkout is a redirect-based transparent checkout
- URL format: `seguro.{yourdomain}/r/{TOKEN}:{QTY},{TOKEN}:{QTY}`
- Each product SKU has a purchase token visible in the dashboard
- Discount coupons via query param: `?promocode=CUPOM`
- Redirect URLs configurable per payment method: `redirect_url_card`, `redirect_url_billet`, `redirect_url_deposit`
- Can redirect directly to checkout (skip cart) or to cart page first

**Webhooks:**
- Available for order status changes (paid, confirmed, shipped, etc.)
- Configure in Yampi Dashboard > Integrations or via API
- Critical for server-side Purchase event tracking

### Tracking & Analytics

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| **Google Tag Manager (Web)** | -- | Client-side tag container | Manages Meta Pixel, Google Ads tag, TikTok Pixel, GA4. Single script load, all pixels configured via GTM. | HIGH |
| **GTM Server-Side Container** | -- | Server-side tracking | Processes events server-to-server. Resistant to ad blockers, ITP, cookie deletion. Required for CAPI. Deploy on GCP or first-party domain. | HIGH |
| **Meta Conversions API (CAPI)** | -- | Server-side Meta tracking | Direct server-to-server event delivery to Meta. Hashed PII (SHA-256 email, phone). Runs alongside Pixel with event deduplication via `event_id`. Implemented via Next.js Route Handlers + Yampi webhooks. | HIGH |
| **Google Ads Enhanced Conversions** | -- | Server-side Google tracking | Hashed first-party data improves attribution. Configured via GTM server-side container. Conversion Linker tag + server-side Ads Conversion Tracking tag. | HIGH |
| **TikTok Events API** | -- | Server-side TikTok tracking | Server-to-server event delivery. Access Token + Pixel ID auth. NOTE: TikTok does NOT support event deduplication -- track via server OR client, not both for same event. | HIGH |
| **GA4** | -- | Analytics | Core analytics. Enhanced e-commerce events (view_item, add_to_cart, begin_checkout, purchase). Data layer serves as single source of truth. | HIGH |

#### Unified Data Layer Architecture

```
Browser Data Layer (window.dataLayer)
        |
        v
   GTM Web Container
   |        |         |
   v        v         v
Meta Pixel  GA4    TikTok Pixel
   |        |         |
   v        v         v
   GTM Server-Side Container (first-party domain)
   |        |         |
   v        v         v
Meta CAPI  Google   TikTok Events API
           Enhanced
           Conversions
```

**E-commerce events to implement:**
| Event | Trigger | Data |
|-------|---------|------|
| `page_view` | Every page | URL, title, UTM params |
| `view_item` | Product page load | Product ID, name, price, category |
| `view_item_list` | Category/listing page | Product array |
| `add_to_cart` | Add to cart click | Product ID, quantity, price |
| `begin_checkout` | Redirect to Yampi Checkout | Cart contents, total value |
| `purchase` | Yampi webhook (order paid) | Order ID, total, products, customer (hashed) |

**Server-side Purchase tracking flow:**
1. Yampi webhook fires on order paid
2. Next.js Route Handler receives webhook at `/api/webhooks/yampi`
3. Handler sends events to: Meta CAPI, Google Enhanced Conversions, TikTok Events API
4. All customer PII is SHA-256 hashed before transmission

**UTM parameter persistence:**
- Capture UTM params on landing from ads
- Store in cookie/localStorage
- Pass to Yampi Checkout URL as query params
- Include in all tracking events for attribution

### Image Optimization

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| **next/image** | built-in | Image optimization | Automatic WebP/AVIF conversion (25-35% savings), lazy loading, responsive srcsets, blur placeholder, CLS prevention via width/height reservation. Uses Sharp under the hood for 40-70% compression. | HIGH |

**Product image strategy:**
- Hero/above-fold: `priority` prop for immediate load (improves LCP)
- Product grid: lazy load with `placeholder="blur"` and low-quality blurDataURL
- Product detail gallery: lazy load below-fold images, priority for main image
- Source images from Yampi CDN, optimized through next/image on Vercel's edge

### Deployment & Hosting

| Technology | Plan | Purpose | Why | Confidence |
|------------|------|---------|-----|------------|
| **Vercel Pro** | $20/mo | Hosting + CDN + Edge | First-class Next.js support (they built it). Edge Network with Sao Paulo PoP for Brazilian traffic. ISR webhook support, Image Optimization CDN, server-side Route Handlers, analytics built-in. Commercial use requires Pro plan ($20/mo is within budget). | HIGH |

**Why Vercel Pro over alternatives:**
- **Not Vercel Hobby (free):** Hobby plan prohibits commercial use. A revenue-generating e-commerce store violates ToS. Pro at $20/mo is the minimum for commercial.
- **Not Cloudflare Pages:** 300+ edge locations (more than Vercel's 200+), and potentially lower latency. But Next.js on Cloudflare requires `@opennextjs/cloudflare` adapter, which is less mature. ISR, Image Optimization, and Route Handlers need workarounds. The DX friction is not worth the marginal latency improvement.
- **Not AWS Amplify:** More configuration overhead. No native ISR support without Lambda@Edge setup. Overkill infrastructure management for a storefront.
- **Not self-hosted (VPS):** Requires manual CDN setup, SSL, CI/CD, scaling. Far more operational burden for a small team. The $20/mo for Vercel Pro buys back significant engineering time.

**Vercel Pro includes:**
- 1 TB Fast Data Transfer/mo (handles ~100K+ visitors)
- 10M Edge Requests/mo
- $20 in monthly overage credits
- Serverless Function duration up to 300s (vs 60s on Hobby)
- Preview deployments for every Git push
- Built-in Web Analytics

**Brazil-specific performance:**
- Vercel Edge Network includes Sao Paulo (GRU) point of presence
- Static pages served from edge: sub-50ms TTFB for Brazilian users
- ISR pages: first request hits origin, subsequent requests served from edge cache
- Image optimization processed at edge, cached globally

### Supporting Libraries

| Library | Version | Purpose | When to Use | Confidence |
|---------|---------|---------|-------------|------------|
| **@next/third-parties** | latest | GTM/GA integration | GTM script loading with `GoogleTagManager` component. Optimized loading, no layout shift. | HIGH |
| **sharp** | latest | Image processing | Auto-installed by Next.js for image optimization. Required in production. | HIGH |
| **js-cookie** | latest | Cookie management | UTM parameter persistence, LGPD consent state, session tracking. Lightweight (~800B). | MEDIUM |
| **crypto-js** (SHA-256 only) | latest | Hashing for CAPI | SHA-256 hash of email/phone for Meta CAPI, Google Enhanced Conversions. Use Node.js native `crypto` in Route Handlers instead if possible. | MEDIUM |
| **@vercel/analytics** | latest | Web analytics | Free with Vercel Pro. Real user metrics, Core Web Vitals. Supplements GA4. | MEDIUM |
| **@vercel/speed-insights** | latest | Performance monitoring | Real user performance data. Tracks LCP, FID, CLS from actual Brazilian mobile users. | MEDIUM |

### Dev Dependencies

| Library | Version | Purpose | Why | Confidence |
|---------|---------|---------|-----|------------|
| **ESLint** | 9.x | Linting | Flat config in v9. Next.js ESLint plugin catches common mistakes. | HIGH |
| **Prettier** | 3.x | Formatting | Consistent code style. `prettier-plugin-tailwindcss` for class sorting. | HIGH |
| **prettier-plugin-tailwindcss** | latest | Tailwind class sorting | Automatic consistent ordering of Tailwind utility classes. | HIGH |
| **Playwright** | latest | E2E testing | Already in the project (playwright configs exist). Test critical conversion flows: product view -> add to cart -> checkout redirect. | HIGH |

---

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Framework | Next.js 16 | Astro | Cart state across islands is painful; needs client interactivity |
| Framework | Next.js 16 | Remix | Weaker ISR story; product pages need static generation |
| Framework | Next.js 16 | Plain React SPA | No SSR/SSG = no SEO for product pages |
| Styling | Tailwind v4 | Keep vanilla CSS | 2730+ lines growing; no tree-shaking; dead CSS accumulates |
| Styling | Tailwind v4 | shadcn/ui | Imposes design language; custom "Organic Editorial" aesthetic needs full control |
| State | Zustand | Redux Toolkit | Overkill for cart + UI state |
| State | Zustand | Jotai | Atomic model less intuitive for cart operations |
| Data | SWR | TanStack Query | 3x larger bundle; extra features not needed for storefront fetching |
| Hosting | Vercel Pro | Cloudflare Pages | Next.js adapter less mature; ISR/Image workarounds needed |
| Hosting | Vercel Pro | AWS Amplify | More config overhead; no native ISR without Lambda@Edge |
| Hosting | Vercel Pro ($20/mo) | Vercel Hobby (free) | Hobby prohibits commercial use; violates ToS |
| Tracking | GTM + CAPI | Direct pixel scripts | No server-side capability; blocked by ad blockers; no unified management |

---

## Architecture Decision: Yampi SDK Strategy

Since Yampi has NO official JavaScript/TypeScript SDK (only PHP at `github.com/somosyampi/yampi-php-sdk`), we build a thin typed wrapper:

```typescript
// lib/yampi/client.ts -- Example structure
const YAMPI_BASE = `https://api.dooki.com.br/v2/${process.env.YAMPI_ALIAS}`;

interface YampiRequestOptions {
  include?: string[];
  limit?: number;
  page?: number;
  skipCache?: boolean;
}

export async function yampiGet<T>(
  path: string,
  options?: YampiRequestOptions
): Promise<YampiResponse<T>> {
  const params = new URLSearchParams();
  if (options?.include) params.set('include', options.include.join(','));
  if (options?.limit) params.set('limit', String(options.limit));
  if (options?.page) params.set('page', String(options.page));
  if (options?.skipCache) params.set('skipCache', 'true');

  const res = await fetch(`${YAMPI_BASE}${path}?${params}`, {
    headers: {
      'Content-Type': 'application/json',
      'User-Token': process.env.YAMPI_TOKEN!,
      'User-Secret-Key': process.env.YAMPI_SECRET_KEY!,
    },
    next: { revalidate: 3600 }, // ISR: revalidate every hour
  });

  if (!res.ok) throw new YampiError(res.status, await res.text());
  return res.json();
}

// Usage in RSC page:
// const products = await yampiGet<Product[]>('/catalog/products', {
//   include: ['skus', 'images'],
//   limit: 20,
// });
```

**Key design decisions for the SDK:**
- Server-only (`'use server'` or only imported in RSC/Route Handlers) -- API keys never reach the client
- Zod schemas validate every response shape
- `next.revalidate` integrates with ISR for product cache
- Yampi webhook handler triggers `revalidatePath()` / `revalidateTag()` for on-demand ISR

---

## Checkout Flow (Yampi Integration)

```
User on Product Page
        |
        v
Click "COMPRAR" (Zustand adds to cart)
        |
        v
Cart state (Zustand + localStorage)
        |
        v
Click "FINALIZAR COMPRA"
        |
        v
Build Yampi Checkout URL:
seguro.{domain}/r/{TOKEN1}:{QTY},{TOKEN2}:{QTY}?promocode=CUPOM&utm_source=...
        |
        v
window.location.href = checkoutURL
(fires begin_checkout event to data layer)
        |
        v
Yampi Checkout (external page)
        |
        v
Payment processed by Yampi
        |
        v
Yampi Webhook -> POST /api/webhooks/yampi
        |
        v
Route Handler fires Purchase events:
- Meta CAPI
- Google Enhanced Conversions
- TikTok Events API
        |
        v
Redirect to Thank You page (redirect_url_card, etc.)
```

---

## Installation

```bash
# Initialize Next.js 16 project with TypeScript and Tailwind
npx create-next-app@latest enatural-store --typescript --tailwind --app --src-dir

# Core dependencies
npm install zustand swr zod js-cookie @vercel/analytics @vercel/speed-insights

# Next.js third-party integrations (GTM)
npm install @next/third-parties

# Dev dependencies
npm install -D prettier prettier-plugin-tailwindcss @playwright/test
```

**Environment variables (.env.local):**
```bash
# Yampi API
YAMPI_ALIAS=your-store-alias
YAMPI_TOKEN=your-user-token
YAMPI_SECRET_KEY=your-secret-key

# Tracking
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=your-pixel-id
META_CAPI_ACCESS_TOKEN=your-meta-token
TIKTOK_ACCESS_TOKEN=your-tiktok-token
TIKTOK_PIXEL_ID=your-tiktok-pixel-id
GOOGLE_ADS_CONVERSION_ID=your-google-conversion-id

# Vercel
NEXT_PUBLIC_SITE_URL=https://genaturais.com.br
```

---

## Migration Path from Current Codebase

The current site is vanilla HTML/CSS/JS. Migration strategy:

1. **Design tokens:** Extract all CSS custom properties from `styles.css` `:root` into Tailwind `@theme` directive. Colors (`--green-*`, `--earth-*`), typography, spacing, shadows, radii all map directly.
2. **Fonts:** Keep DM Serif Display + Outfit via `next/font/google` (automatic optimization, no FOUT).
3. **Components:** Each HTML section becomes a React Server Component. Product/seller/kit data arrays in `scripts.js` are replaced by Yampi API calls.
4. **Images:** Current `img/` assets move to `public/img/`. Product images come from Yampi CDN via `next/image`.
5. **Interactivity:** FAQ accordion, search, cart, scroll animations -- client components with `'use client'` directive. Only these ship JS to the browser.

---

## Sources

### Yampi API
- [Yampi API Documentation](https://docs.yampi.com.br) -- Official developer portal
- [Yampi API Introduction](https://docs.yampi.com.br/api-reference/introduction) -- Base URL, pagination, includes
- [Yampi PHP SDK](https://github.com/somosyampi/yampi-php-sdk) -- Only official SDK (PHP)
- [Yampi GitHub Organization](https://github.com/somosyampi) -- 28 repos, no JS/TS SDK
- [Yampi Checkout Link Format](https://help.yampi.com.br/pt-BR/articles/6067074-como-gerar-um-link-de-compra-para-varios-produtos) -- URL format for cart pre-population
- [Yampi Checkout Configuration](https://help.yampi.com.br/pt-BR/articles/6067047-como-preencher-as-configuracoes-gerais-do-checkout) -- Redirect URL settings

### Next.js
- [Next.js 16 Blog Post](https://nextjs.org/blog/next-16) -- Turbopack stable, React Compiler, routing overhaul
- [Next.js 16.1 Release](https://nextjs.org/blog/next-16-1) -- Latest stable, Turbopack FS caching
- [Next.js Rendering Strategies](https://dev.to/rayan2228/nextjs-rendering-strategies-csr-vs-ssr-vs-ssg-vs-isr-complete-guide-26j4) -- SSG/ISR for e-commerce
- [Next.js Image Optimization](https://nextjs.org/docs/app/getting-started/images) -- Sharp, WebP/AVIF, lazy loading
- [Next.js Third-Party Libraries](https://nextjs.org/docs/app/building-your-application/optimizing/third-party-libraries) -- GTM integration

### Tailwind CSS
- [Tailwind CSS v4.0 Release](https://tailwindcss.com/blog/tailwindcss-v4) -- Ground-up rewrite, performance gains
- [Tailwind CSS v4.2 (Latest)](https://github.com/tailwindlabs/tailwindcss/releases) -- Feb 2026 release

### State Management
- [Zustand E-commerce with Next.js 15](https://dev.to/blamsa0mine/building-a-modern-e-commerce-app-with-nextjs-15-zustand-and-typescript-18i5) -- Cart implementation patterns
- [SWR vs TanStack Query](https://corner.buka.sh/tanstack-query-vs-swr-a-comprehensive-guide-for-next-js-15-projects/) -- Next.js data fetching comparison

### Tracking
- [Meta Conversions API Overview](https://www.didomi.io/blog/meta-conversions-api-capi-tracking) -- CAPI implementation
- [Meta CAPI Guide 2026](https://www.wetracked.io/post/what-is-capi-meta-facebook-conversion-api) -- Dual Pixel + CAPI setup
- [TikTok Events API](https://ads.tiktok.com/help/article/events-api) -- Server-side tracking (no deduplication)
- [GTM Server-Side with Next.js](https://github.com/vercel/next.js/discussions/64562) -- Implementation discussion
- [Google Ads Server-Side Tracking](https://developers.google.com/tag-platform/tag-manager/server-side/ads-setup) -- Enhanced conversions setup
- [Unified Data Layer Pattern](https://digitalmicroenterprise.com/meta-pixel-tracking-using-google-tag-manager-and-ga4-data-layer) -- GA4 data layer as single source of truth

### Hosting
- [Vercel Edge Network Regions](https://vercel.com/docs/edge-network/regions) -- Sao Paulo PoP confirmed
- [Vercel Pro Plan](https://vercel.com/docs/plans/pro-plan) -- $20/mo, commercial use
- [Vercel Hobby Plan Restrictions](https://vercel.com/docs/plans/hobby) -- No commercial use
- [Cloudflare vs Vercel Edge Performance](https://dev.to/dataformathub/cloudflare-vs-vercel-vs-netlify-the-truth-about-edge-performance-2026-50h0) -- 2026 comparison
