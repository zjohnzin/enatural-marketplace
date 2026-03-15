# Architecture Patterns

**Domain:** Headless e-commerce with Yampi backend, conversion-focused frontend
**Researched:** 2026-03-14

## Recommended Architecture

### High-Level Overview

```
                          +---------------------------+
                          |     Vercel Edge Network    |
                          |  (CDN + Edge Middleware)   |
                          +---------------------------+
                                      |
                    A/B Split (cookie) | URL Rewrite
                                      |
                    +-----------------+-----------------+
                    |                                   |
            +-------v--------+                 +--------v-------+
            |   Store Pages  |                 | Landing Pages  |
            | (Next.js App)  |                 | (Templates)    |
            | - Catalog      |                 | - VSL           |
            | - Product PDP  |                 | - Sales Letter  |
            | - Cart         |                 | - Hybrid        |
            +-------+--------+                 +--------+-------+
                    |                                   |
                    +------------------+----------------+
                                       |
                              +--------v--------+
                              |   BFF Layer     |
                              | (Next.js API    |
                              |  Routes /api/*) |
                              +--------+--------+
                                       |
              +------------------------+------------------------+
              |                        |                        |
     +--------v--------+    +---------v--------+    +----------v---------+
     |   Yampi API v2  |    | Tracking Gateway |    |  Yampi Checkout    |
     | api.dooki.com.br|    | (Server-side)    |    | seguro.domain/r/   |
     | /v2/{alias}/... |    | Meta CAPI        |    | TOKEN:QTY,...      |
     |                 |    | Google Ads API    |    | ?promocode=X       |
     | - catalog       |    | TikTok Events    |    | &utm_source=...    |
     | - products      |    |                  |    | &metadata[k]=v     |
     | - collections   |    +------------------+    +--------------------+
     | - SKUs          |
     | - logistics     |
     +--------+--------+
              |
     +--------v--------+
     | Yampi Webhooks   |
     | - order.created  |
     | - order.approved |
     | - cart.abandoned |
     | - payment.denied |
     +------------------+
```

### Component Boundaries

| Component | Responsibility | Communicates With | Auth Model |
|-----------|---------------|-------------------|------------|
| **Vercel Edge Middleware** | A/B test routing, UTM capture, geo-redirect, bot detection | Next.js pages (via URL rewrite), Edge Config | No auth (runs pre-cache) |
| **Store Pages (Next.js)** | Product catalog, PDP, categories, cart UI, CRO elements | BFF Layer via internal fetch | No auth (public pages) |
| **Landing Pages (Next.js)** | Dedicated ad traffic pages, modular templates, variant system | BFF Layer, Tracking Gateway | No auth (public pages) |
| **BFF Layer (API Routes)** | Proxy to Yampi API, data transformation, caching, cart state assembly | Yampi API v2, Tracking Gateway | Yampi User-Token + User-Secret-Key (server-only, never exposed to browser) |
| **Yampi API v2** | Product data, SKUs, prices, stock, collections, logistics | BFF Layer (server-to-server) | User-Token + User-Secret-Key headers |
| **Yampi Checkout** | Payment processing, order creation, customer data collection | Frontend (redirect), Yampi backend | Token-based purchase links |
| **Tracking Gateway** | Server-side event dispatch to Meta/Google/TikTok | Meta CAPI, Google Ads API, TikTok Events API | Platform-specific API tokens (server-only) |
| **Yampi Webhooks** | Post-purchase events (order approved, cart abandoned, payment denied) | BFF Layer (incoming HTTP POST) | Webhook signature validation |
| **Client-side Tracking** | Browser pixel events (redundant with server-side for deduplication) | Meta Pixel, GA4, TikTok Pixel (via GTM or inline) | No auth (pixel IDs only) |

---

## Data Flow

### 1. Product Catalog Flow (Read-Only)

```
User visits /produtos or /produto/[slug]
        |
        v
Next.js (ISR) serves cached HTML from CDN
        |
        | (if stale or first build)
        v
Next.js getStaticProps / generateStaticParams
        |
        v
BFF: GET /api/products?category=X
        |
        v
Yampi: GET https://api.dooki.com.br/v2/{alias}/catalog/products/?include=skus,images
        |
        v
BFF transforms response:
  - Flatten SKU data (price, stock, discount)
  - Map image URLs to CDN-optimized paths
  - Calculate kit pricing (1/3/5 pote logic)
  - Strip admin-only fields
        |
        v
Next.js renders static HTML → CDN caches for revalidation period
```

**Key Yampi Catalog Endpoints:**
- `GET /v2/{alias}/catalog/products/` -- List products (supports `?include=skus,images`)
- `GET /v2/{alias}/catalog/products/{id}` -- Single product detail
- `GET /v2/{alias}/public/catalog/collections` -- List collections (requires `?id[]=`)
- `GET /v2/{alias}/catalog/products/{id}/skus` -- Product SKUs
- `GET /v2/{alias}/catalog/variations` -- List variation types

**Yampi API Specifics:**
- Base URL: `https://api.dooki.com.br/v2/{alias}`
- Auth headers: `User-Token` and `User-Secret-Key` (both required)
- Content-Type: `application/json`
- Default pagination: 10 results/page (configurable via `limit` param)
- Ordering: `orderBy` and `sortedBy` query params
- GET responses cached for 30 minutes by Yampi servers
- Includes system: `?include=skus,images,variations` to load related data

**Confidence:** MEDIUM -- endpoint patterns confirmed via official docs at docs.yampi.com.br, but specific response schemas need validation with live API calls.

### 2. Cart Management Flow

```
User clicks "Adicionar ao Carrinho"
        |
        v
Client-side state update (React state + localStorage backup)
  - Cart items: [{sku_id, product_id, token, name, price, qty, image}]
  - Cart totals recalculated client-side
  - Mini cart badge animates
  - CRO: "Falta R$XX para FRETE GRATIS" updates
        |
        v
dataLayer.push({ event: 'add_to_cart', ecommerce: {...} })
        |
        +--> Client-side: Meta Pixel fbq('track', 'AddToCart', ...)
        +--> Client-side: GA4 gtag('event', 'add_to_cart', ...)
        +--> Client-side: TikTok ttq.track('AddToCart', ...)
        |
        +--> Server-side: POST /api/track (BFF → Meta CAPI + Google + TikTok Events API)
```

**Cart State Architecture Decision: Client-Side with Checkout Link Assembly**

Use client-side cart state (React state + localStorage persistence) because:

1. **Yampi Checkout is the cart authority.** When the user clicks "Finalizar Compra", the frontend assembles a Yampi checkout redirect URL from the cart items. Yampi takes over from there. There is no Yampi Cart API to keep in sync.

2. **No user accounts in v1.** Guest checkout only means no cross-device cart sync is needed. localStorage is sufficient.

3. **Performance.** No API calls for cart operations means instant UI updates. Critical for mobile on 3G/4G connections.

4. **Simplicity.** Fewer moving parts, fewer failure modes.

**Cart State Shape:**

```typescript
interface CartItem {
  sku_id: string;
  product_id: string;
  purchase_token: string;  // Yampi's token for checkout link
  name: string;
  variant_label: string;   // e.g., "3 Potes"
  price: number;           // unit price in BRL cents
  original_price: number;  // "De" price for strikethrough
  quantity: number;
  image_url: string;
  max_stock: number;       // for stock validation
}

interface CartState {
  items: CartItem[];
  utm: {                   // captured on landing, persisted
    source: string;
    medium: string;
    campaign: string;
    content: string;
    term: string;
  };
  metadata: Record<string, string>;  // custom tracking fields
}
```

### 3. Checkout Redirect Flow

```
User clicks "Finalizar Compra"
        |
        v
Frontend assembles Yampi checkout URL:
  seguro.{domain}/r/TOKEN_A:3,TOKEN_B:1?utm_source=meta&utm_campaign=emagrecer&metadata[landing]=vsl-v2
        |
        v
dataLayer.push({ event: 'begin_checkout', ecommerce: {...} })
        |
        +--> Client pixels: InitiateCheckout events
        +--> Server-side: POST /api/track → CAPI events
        |
        v
window.location.href = checkoutURL
        |
        v
Yampi Checkout (external domain) takes over:
  - Customer info form (name, CPF, address)
  - Payment (PIX, cartao, boleto)
  - Order completion
        |
        v
Yampi fires its own pixels:
  - CompletePayment / Purchase events
  - AddPaymentInfo events
        |
        v
Yampi Webhook → POST to our /api/webhooks/yampi
  - order.approved → server-side Purchase event to CAPI
  - payment.denied → alert/retry logic
  - cart.abandoned → recovery flow (v2)
```

**Checkout Link Format (confirmed from Yampi docs):**
```
seguro.{yourdomain}.com.br/r/{TOKEN_A}:{QTY},{TOKEN_B}:{QTY}
  ?promocode=CUPOM
  &utm_source=meta
  &utm_medium=cpc
  &utm_campaign=emagrecer-jan
  &utm_content=vsl-v2
  &utm_term=suplemento+natural
  &metadata[landing_variant]=a
  &metadata[session_id]=abc123
  &customerToken=uuid  (if returning customer)
```

**Confidence:** HIGH -- checkout link format confirmed via official Yampi help center documentation.

### 4. Tracking & Pixel Architecture

```
+-------------------+     +----------------------+     +------------------+
|  Browser (Client) |     |    BFF / API Routes  |     |  Ad Platforms    |
+-------------------+     +----------------------+     +------------------+
|                   |     |                      |     |                  |
| dataLayer.push()  |     | POST /api/track      |     |                  |
|   |               |     |   |                  |     |                  |
|   +--> GTM Web    |     |   +--> Meta CAPI  -------> | Meta Ads         |
|   |    Container  |     |   |    (Graph API)   |     |                  |
|   |    |          |     |   |                  |     |                  |
|   |    +--> Meta  ------|--(dedup via event_id)----> |                  |
|   |    |    Pixel |     |   |                  |     |                  |
|   |    |          |     |   +--> Google Ads -------> | Google Ads       |
|   |    +--> GA4  -------|--(dedup via          |     |                  |
|   |    |          |     |   |  transaction_id) |     |                  |
|   |    |          |     |   |                  |     |                  |
|   |    +--> TikTok------|--(dedup via event_id)----> | TikTok Ads       |
|   |         Pixel |     |   +--> TikTok Events |     |                  |
|   |               |     |        API           |     |                  |
+---+---------------+     +----------------------+     +------------------+

                    +-------------------+
                    | Yampi Webhooks    |
                    | (post-checkout)   |
                    +--------+----------+
                             |
                    order.approved
                             |
                    +--------v----------+
                    | POST /api/webhooks|
                    | /yampi            |
                    +--------+----------+
                             |
                    Server-side Purchase
                    events (definitive)
                             |
                    +--------v----------+
                    | Meta CAPI         |
                    | Google Ads API    |
                    | TikTok Events API |
                    +-------------------+
```

**Tracking Architecture -- Dual-Layer with Deduplication:**

| Layer | Purpose | Events | Deduplication |
|-------|---------|--------|---------------|
| **Client-side (browser pixels)** | Fast, immediate event capture for optimization signals | ViewContent, AddToCart, InitiateCheckout | `event_id` generated client-side, shared with server |
| **Server-side (BFF -> CAPI)** | Reliable, ad-blocker-proof event capture | Same events + Purchase (from webhook) | Same `event_id` from client; platforms auto-deduplicate |
| **Webhook-triggered (Yampi -> BFF)** | Definitive purchase confirmation | Purchase (order.approved) | `order_id` from Yampi as `event_id` |

**Event ID Strategy:**

```typescript
// Generate once per user action, pass to both client and server
const eventId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Client-side
fbq('track', 'AddToCart', { content_ids: [...] }, { eventID: eventId });

// Server-side (sent to /api/track alongside client event)
await fetch('/api/track', {
  method: 'POST',
  body: JSON.stringify({
    event_name: 'AddToCart',
    event_id: eventId,
    user_data: { /* hashed email, phone, fbp, fbc cookies */ },
    custom_data: { content_ids: [...], value: 149.90, currency: 'BRL' }
  })
});
```

**Platform-Specific Server-Side Requirements:**

| Platform | API | Auth | Hashing | Key Fields |
|----------|-----|------|---------|------------|
| Meta CAPI | `POST graph.facebook.com/v18.0/{pixel_id}/events` | Access Token (system user) | SHA256 on email, phone, name, city, state, zip, country | `event_id`, `fbp` cookie, `fbc` cookie, `client_ip_address`, `client_user_agent` |
| Google Ads | Measurement Protocol (GA4) or Google Ads API | API secret + Measurement ID | No hashing needed | `client_id`, `transaction_id` |
| TikTok Events API | `POST business-api.tiktok.com/open_api/v1.3/event/track/` | Access Token | SHA256 on email, phone, external_id | `event_id`, `ttclid` cookie |

**Confidence:** HIGH for Meta CAPI (well-documented). MEDIUM for Google/TikTok server-side (patterns confirmed, specifics need implementation validation).

---

## Patterns to Follow

### Pattern 1: Backend-for-Frontend (BFF) Proxy

**What:** All Yampi API calls go through Next.js API Routes (`/api/*`), never directly from the browser.

**Why:**
- Yampi API requires `User-Token` and `User-Secret-Key` headers -- these MUST NOT be exposed to the browser
- Enables response transformation (flatten SKUs, calculate kit prices, strip admin fields)
- Single point for caching, rate limiting, error handling
- Enables server-side tracking alongside data fetches

**Example:**

```typescript
// app/api/products/route.ts
import { NextResponse } from 'next/server';

const YAMPI_BASE = `https://api.dooki.com.br/v2/${process.env.YAMPI_ALIAS}`;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  const yampiRes = await fetch(
    `${YAMPI_BASE}/catalog/products/?include=skus,images&limit=20${
      category ? `&category=${category}` : ''
    }`,
    {
      headers: {
        'User-Token': process.env.YAMPI_TOKEN!,
        'User-Secret-Key': process.env.YAMPI_SECRET!,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 300 }, // ISR: revalidate every 5 min
    }
  );

  const data = await yampiRes.json();

  // Transform for frontend consumption
  const products = data.data.map(transformProduct);

  return NextResponse.json({ products });
}
```

### Pattern 2: Incremental Static Regeneration (ISR) for Product Pages

**What:** Product and category pages are statically generated at build time, then revalidated on a time interval.

**Why:**
- Sub-second page loads from CDN edge (critical for 80%+ mobile traffic on 3G/4G)
- Yampi API default GET cache is 30 min anyway; ISR of 5-15 min aligns well
- Product data (name, description, images) changes infrequently
- Price/stock changes reflected within revalidation window

**When:**
- Product detail pages (PDP): revalidate every 300s (5 min)
- Category listings: revalidate every 600s (10 min)
- Landing pages: revalidate every 3600s (1 hour) or on-demand via webhook

**Example:**

```typescript
// app/produto/[slug]/page.tsx
export async function generateStaticParams() {
  // Build top products at deploy time
  const products = await fetchAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export const revalidate = 300; // ISR: 5 minutes

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await fetchProduct(params.slug);
  return <ProductDetailPage product={product} />;
}
```

### Pattern 3: Unified Data Layer for Tracking

**What:** A single `dataLayer` object that all tracking systems read from, populated by a centralized `track()` function.

**Why:**
- One source of truth for event data across Meta, Google, TikTok
- Makes adding/removing platforms trivial
- Ensures consistent event naming and parameters
- Generates `event_id` once, passes to both client and server

**Example:**

```typescript
// lib/tracking.ts
export function track(eventName: string, data: TrackingData) {
  const eventId = generateEventId();

  // 1. Push to dataLayer (GTM picks up for client-side pixels)
  window.dataLayer?.push({
    event: eventName,
    event_id: eventId,
    ecommerce: data.ecommerce,
  });

  // 2. Send to server-side tracking endpoint
  navigator.sendBeacon('/api/track', JSON.stringify({
    event_name: eventName,
    event_id: eventId,
    event_time: Math.floor(Date.now() / 1000),
    user_data: collectUserData(),  // fbp, fbc, ttclid cookies + hashed PII
    custom_data: data.ecommerce,
    source_url: window.location.href,
  }));
}
```

### Pattern 4: Modular Landing Page Templates with A/B Variants

**What:** Landing pages are composed from reusable section components. Variants are pre-built at deploy time and routed via Edge Middleware.

**Why:**
- Ad traffic needs dedicated, high-conversion pages separate from the main store
- Different products/audiences need different page structures
- A/B testing at the edge means zero CLS and no layout shift
- Pre-rendered variants = no performance penalty for testing

**Architecture:**

```
/lp/[product]/[variant]
  |
  +-- /lp/emagrecer/vsl-a     (Video Sales Letter, variant A)
  +-- /lp/emagrecer/vsl-b     (VSL with different headline)
  +-- /lp/emagrecer/carta     (Long-form sales letter)
  +-- /lp/testosterona/hibrido (Hybrid template)
```

**Edge Middleware routing:**

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();

  // Only apply to /lp/* routes
  if (url.pathname.startsWith('/lp/')) {
    const segments = url.pathname.split('/');
    // /lp/emagrecer → needs variant assignment
    if (segments.length === 3) {
      const existingVariant = request.cookies.get('ab_variant')?.value;
      const variant = existingVariant || assignVariant(); // weighted random

      if (!existingVariant) {
        const response = NextResponse.rewrite(
          new URL(`${url.pathname}/${variant}`, request.url)
        );
        response.cookies.set('ab_variant', variant, { maxAge: 60 * 60 * 24 * 30 });
        return response;
      }

      return NextResponse.rewrite(
        new URL(`${url.pathname}/${variant}`, request.url)
      );
    }
  }
}
```

**Landing Page Section Components:**

| Section | Purpose | Variants |
|---------|---------|----------|
| `HeroVideo` | VSL embed with autoplay | Full-width, split-screen |
| `HeroHeadline` | Big headline + subheadline + CTA | Emotional, scientific, social-proof |
| `BenefitsList` | Icons + benefit text | 3-col, single-col, accordion |
| `SocialProof` | Testimonials, ratings, counters | Carousel, grid, single-featured |
| `PricingTable` | Kit options (1/3/5 potes) | Horizontal, vertical, highlight-middle |
| `UrgencyBar` | Countdown, stock indicator, recent-purchase | Sticky top, inline, modal |
| `FAQ` | Common questions accordion | Standard, tabbed |
| `StickyCTA` | Fixed bottom purchase button | Simple, with mini-cart summary |
| `TrustBar` | Security seals, guarantee badge | Inline, floating |

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Exposing Yampi API Keys to Browser

**What:** Calling `api.dooki.com.br` directly from client-side JavaScript with tokens in headers.
**Why bad:** API keys leaked in browser DevTools. Anyone can read/modify your product data, prices, inventory.
**Instead:** All Yampi API calls go through the BFF (`/api/*` routes). Keys exist only in `process.env` on the server.

### Anti-Pattern 2: Managing Cart State on a Custom Backend

**What:** Building a cart API with database persistence, sync logic, session management.
**Why bad:** Massive complexity for zero benefit. Yampi Checkout is the source of truth for orders. Your "cart" is just a list of items the user wants to buy -- it becomes real only when they hit the checkout link.
**Instead:** Client-side cart state in React state + localStorage. Assemble Yampi checkout link from cart items at redirect time.

### Anti-Pattern 3: Relying Only on Client-Side Pixels

**What:** Meta Pixel, GA4, TikTok Pixel in the browser only, no server-side tracking.
**Why bad:** Ad blockers hide 30%+ of events. iOS privacy features limit cookie tracking. Attribution data becomes unreliable, ad spend optimization suffers.
**Instead:** Dual-layer tracking: client-side pixels + server-side CAPI. Deduplicate via `event_id`.

### Anti-Pattern 4: Building Custom Checkout

**What:** Creating your own checkout form with payment processing.
**Why bad:** PCI compliance burden, payment fraud liability, months of development, legal requirements for Brazilian payment methods (PIX, boleto). Yampi Checkout handles all of this.
**Instead:** Redirect to Yampi Checkout with pre-populated cart. Focus frontend effort on pre-checkout conversion optimization.

### Anti-Pattern 5: Monolithic Landing Pages

**What:** Each landing page is a fully custom, one-off page with no shared components.
**Why bad:** Every new product launch or A/B test requires full page development. Content changes require developer involvement. Scales poorly.
**Instead:** Modular section-based templates composed from a library of reusable components. Content driven by CMS or config files. New variants require only section reordering and content changes.

---

## Component Build Order (Dependencies)

The build order is driven by dependencies between components. Each phase builds on the previous one.

```
Phase 1: Foundation
  +-- Next.js project setup (App Router)
  +-- Design system migration (CSS custom properties, BEM → CSS Modules or Tailwind)
  +-- BFF Layer skeleton (/api/* routes)
  +-- Yampi API integration (auth, product fetch, transform)
  |
  v
Phase 2: Core Store
  +-- Product listing page (ISR, category filters)
  +-- Product detail page (PDP with CRO elements)
  +-- Cart state management (React Context + localStorage)
  +-- Checkout redirect (Yampi link assembly)
  +-- Mobile-first layout (sticky CTA, mini-cart)
  |
  v
Phase 3: Tracking Infrastructure
  +-- Unified data layer (track() function)
  +-- Client-side pixels (Meta, GA4, TikTok via GTM or inline)
  +-- Server-side tracking endpoint (/api/track)
  +-- Meta CAPI integration
  +-- Google Ads / GA4 Measurement Protocol
  +-- TikTok Events API integration
  +-- Event deduplication (event_id strategy)
  |
  v
Phase 4: Webhook Pipeline
  +-- Yampi webhook receiver (/api/webhooks/yampi)
  +-- Webhook signature validation
  +-- Server-side Purchase events (order.approved → CAPI)
  +-- UTM/metadata passthrough verification
  |
  v
Phase 5: Landing Page System
  +-- Landing page template framework
  +-- Section component library
  +-- Edge Middleware A/B routing
  +-- Landing page content configuration
  +-- Ad traffic UTM → landing page → checkout flow
  |
  v
Phase 6: Optimization & Recovery
  +-- Cart abandonment recovery (Yampi webhook → WhatsApp/email)
  +-- Conversion rate monitoring dashboards
  +-- Performance monitoring (Core Web Vitals)
  +-- A/B test analysis pipeline
```

**Phase ordering rationale:**
- **Phase 1 before 2:** BFF + Yampi API integration is the backbone. Store pages cannot render without product data.
- **Phase 2 before 3:** Tracking requires user events (view product, add to cart, checkout). Events do not exist without store functionality.
- **Phase 3 before 4:** Webhooks fire server-side Purchase events -- same tracking infrastructure from Phase 3.
- **Phase 4 before 5:** Landing pages drive ad traffic. UTM passthrough must be verified working end-to-end before spending ad budget.
- **Phase 5 before 6:** Optimization requires baseline metrics and working landing pages to optimize.

---

## Scalability Considerations

| Concern | At launch (100 users/day) | At 1K users/day | At 10K users/day |
|---------|--------------------------|-----------------|------------------|
| **Page loads** | ISR + Vercel CDN handles easily | Same -- pages served from edge | Same -- ISR is CDN-cached |
| **Yampi API calls** | BFF revalidation every 5 min | Same -- ISR reduces API calls to 1 per revalidation | Monitor Yampi rate limits; increase revalidation period if needed |
| **Tracking events** | /api/track handles inline | Same -- serverless functions scale | Consider batching events; Vercel serverless scales automatically |
| **Cart state** | localStorage per device | Same | Same -- no server cost |
| **Checkout** | Yampi Checkout handles all payment processing | Same -- Yampi scales independently | Same |
| **Webhook processing** | Minimal volume | Queue-based processing if needed | Consider async queue (Vercel KV or external) |

---

## Technology Assumptions for This Architecture

This architecture assumes the stack decisions from STACK.md:

- **Framework:** Next.js 15 (App Router) -- for ISR, API Routes (BFF), Edge Middleware
- **Hosting:** Vercel -- for Edge Network CDN, serverless functions, Edge Middleware
- **Yampi API v2:** REST API at `api.dooki.com.br/v2/{alias}` with token auth
- **Checkout:** Yampi Checkout via redirect URL (no custom checkout)
- **Tracking:** GTM Web Container (client) + Next.js API Routes (server-side CAPI)
- **Cart:** Client-side React state + localStorage (no server-side cart)

---

## Sources

- [Yampi API Documentation](https://docs.yampi.com.br) -- API modules, authentication, endpoints (MEDIUM confidence)
- [Yampi Postman Collection](https://www.postman.com/yampi-api/yampi-api/overview) -- API endpoint exploration
- [Yampi Help: Checkout Link Format](https://help.yampi.com.br/pt-BR/articles/6067074-como-gerar-um-link-de-compra-para-varios-produtos) -- Purchase link structure (HIGH confidence)
- [Yampi Help: UTM Parameters](https://help.yampi.com.br/pt-BR/articles/12166025-como-usar-metadata-e-utms-na-yampi) -- UTM passthrough and metadata (HIGH confidence)
- [Yampi Help: TikTok Pixel Events](https://help.yampi.com.br/pt-BR/articles/6871657-quais-eventos-a-yampi-envia-para-o-pixel-do-tiktok) -- Checkout pixel events (HIGH confidence)
- [Next.js BFF Pattern](https://nextjs.org/docs/app/guides/backend-for-frontend) -- API Routes as proxy (HIGH confidence)
- [Vercel ISR Documentation](https://nextjs.org/docs/pages/guides/incremental-static-regeneration) -- Static regeneration (HIGH confidence)
- [Vercel Edge Middleware A/B Testing](https://vercel.com/blog/ab-testing-with-nextjs-and-vercel) -- Cookie-based A/B splits (HIGH confidence)
- [Meta CAPI Guide](https://www.bestever.ai/post/meta-capi) -- Server-side event tracking (HIGH confidence)
- [Meta CAPI Gateway](https://stape.io/fb-capi-gateway) -- Managed CAPI setup (MEDIUM confidence)
- [TikTok Events API](https://ads.tiktok.com/help/article/events-api) -- Server-side TikTok tracking (MEDIUM confidence)
- [GTM Server-Side Tagging](https://developers.google.com/tag-platform/tag-manager/server-side/intro) -- Server container architecture (HIGH confidence)
- [Cloudflare Zaraz](https://measureschool.com/cloudflare-zaraz/) -- Free server-side tagging alternative (MEDIUM confidence)
- [Headless Commerce 2026 Guide](https://www.digitalapplied.com/blog/headless-commerce-2026-api-first-ecommerce-guide) -- Architecture patterns (MEDIUM confidence)
