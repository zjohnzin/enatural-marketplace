# Roadmap: eNatural Marketplace

## Overview

Transform the existing static landing page into a headless e-commerce storefront that converts paid mobile traffic into nutraceutical sales. Yampi handles the entire backend; the frontend's sole job is maximum conversion rate. The roadmap moves from Yampi API integration foundation, through a complete purchase funnel, to verified tracking infrastructure, and finally dedicated landing pages for ad traffic. Nothing ships to paid traffic until tracking is verified end-to-end.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation + Yampi SDK** - Next.js project, BFF proxy with caching, Yampi typed SDK, design system migration, responsive layout system
- [x] **Phase 2: Core Store + Purchase Funnel** - Complete storefront: catalog, product pages, cart, checkout redirect, mobile UX, trust elements, WhatsApp, UX polish, Yampi dashboard config (completed 2026-03-15)
- [ ] **Phase 3: Yampi Real Integration** - Connect real Yampi API, gradually replace mock data with real products/prices/stock/categories, real checkout redirect, BFF proxy with live data
- [ ] **Phase 4: Tracking Infrastructure** - LGPD consent gate, unified data layer (GTM), all client-side pixels (Meta, GA4, Google Ads, TikTok), UTM passthrough, end-to-end verification (deferred — ad platform accounts not yet created)
- [ ] **Phase 5: CRO Landing Pages** - Modular landing page template system for ad traffic with urgency/scarcity triggers (countdown, stock indicator, purchase pop-up)

## Phase Details

### Phase 1: Foundation + Yampi SDK
**Goal**: Developers can fetch any Yampi data (products, prices, stock, categories) through a cached BFF layer that survives real ad traffic volume, and the design system renders correctly across all breakpoints
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-02, FOUND-03, FOUND-04
**Success Criteria** (what must be TRUE):
  1. A product listing page renders real Yampi product data (name, price, image) served through the BFF proxy
  2. Repeated rapid requests to the BFF do not hit Yampi API rate limits (30 req/min) -- cached responses are served
  3. The design system (typography, color palette, component styles) renders consistently at 375px, 640px, 768px, and 1024px breakpoints
  4. Yampi SDK wrapper returns typed responses for products, SKUs, prices, images, categories, and stock endpoints
**Plans:** 3 plans

Plans:
- [x] 01-00-PLAN.md -- Wave 0: Test infrastructure (Playwright config, test skeletons for FOUND-01 through FOUND-04)
- [x] 01-01-PLAN.md -- Next.js 15 scaffold, typed Yampi SDK with mock data, BFF proxy with caching + rate limiting
- [x] 01-02-PLAN.md -- Tailwind v4 design system migration, shadcn/ui customization, responsive layout, homepage with product grid

### Phase 2: Core Store + Purchase Funnel
**Goal**: A user arriving from an ad can browse products, view full product details, add items to cart, and complete purchase through Yampi Checkout -- entirely on mobile with trust signals throughout
**Depends on**: Phase 1
**Requirements**: STORE-01, STORE-02, STORE-03, STORE-04, STORE-05, STORE-06, STORE-07, STORE-08, CART-01, CART-02, CART-03, CART-04, CART-05, CART-06, CART-07, CART-08, MOB-01, MOB-02, MOB-03, MOB-04, MOB-05, MOB-06, WHATS-01, WHATS-02, TRUST-01, TRUST-02, TRUST-03, TRUST-04, CRO-01, CRO-02, UX-01, UX-02, YAMPI-01, YAMPI-02, YAMPI-03, YAMPI-04
**Success Criteria** (what must be TRUE):
  1. User on mobile can browse product catalog by category, search by name, open a product page with gallery/zoom, see De/Por pricing with kit options, read benefits/ingredients/reviews, and see trust badges -- all above the fold on the product page
  2. User can add a product or kit to cart, see the mini cart flyout with items and total, see the cart badge update in header, and the cart persists across page refreshes
  3. User can proceed to Yampi Checkout with pre-populated cart (including coupon if applied) and sees PIX, cartao, boleto as payment options on the Yampi side
  4. On mobile (375px-768px), sticky CTA appears after scrolling past original CTA, free shipping bar shows at top, WhatsApp button is accessible without overlapping other elements, and all touch targets are minimum 44x44px
  5. LCP is under 2.5s on a 4G connection with skeleton loading visible during data fetch
**Plans:** 5/5 plans complete

Plans:
- [x] 02-00-PLAN.md -- Wave 0: Test infrastructure (Playwright e2e stubs + cart reducer unit test stubs)
- [x] 02-01-PLAN.md -- Cart system foundation (types, reducer, utils, CartProvider, extended mock data with reviews/benefits/badges)
- [x] 02-02-PLAN.md -- Product catalog page + product detail page (gallery, kit selector, benefits, reviews, trust badges, related products)
- [x] 02-03-PLAN.md -- Cart UI (mini cart drawer, full cart page, coupon, free shipping, toast, checkout redirect, BFF routes)
- [x] 02-04-PLAN.md -- Mobile UX polish, trust/compliance (cookie banner, legal pages, footer), WhatsApp, Yampi dashboard docs

### Phase 3: Yampi Real Integration
**Goal**: The store fetches real product data from Yampi API (products, prices, stock, categories, images) through the BFF proxy, replacing all mock data gradually, and checkout redirects to Yampi with real cart data
**Depends on**: Phase 2
**Requirements**: YAMPI-01, YAMPI-02, YAMPI-03, STORE-01
**Success Criteria** (what must be TRUE):
  1. Product catalog page displays real products from Yampi API with correct names, prices, images, and categories
  2. Product detail pages show real Yampi data (description, SKUs, stock availability, pricing tiers)
  3. Cart and checkout redirect work with real Yampi product IDs and SKUs
  4. BFF proxy caches Yampi responses and respects rate limits (30 req/min) under normal traffic
  5. Graceful fallback when Yampi API is unavailable (error states, not broken pages)
**Plans**: TBD

Plans:
- (to be planned via /gsd:plan-phase 3)

### Phase 4: Tracking Infrastructure
**Goal**: Every user action in the purchase funnel (view, add to cart, checkout, purchase) is tracked by all ad platforms with LGPD-compliant consent, so ad campaigns can be optimized with reliable conversion data
**Depends on**: Phase 3
**Requirements**: TRACK-01, TRACK-02, TRACK-03, TRACK-04, TRACK-05, TRACK-06, TRACK-07
**Success Criteria** (what must be TRUE):
  1. No tracking pixels fire until user explicitly accepts cookies via the LGPD consent banner -- rejecting blocks all marketing/analytics scripts
  2. After consent, viewing a product fires ViewContent (Meta), view_item (GA4), and ViewContent (TikTok) with correct product data (ID, name, price, category)
  3. Adding to cart fires AddToCart across all platforms; initiating checkout fires InitiateCheckout (Meta) and begin_checkout (GA4/Google Ads) -- all events visible in respective platform debug tools
  4. UTM parameters from the original ad click are captured, persisted in sessionStorage, and passed through to Yampi Checkout so purchase attribution traces back to the campaign
  5. All pixel events flow through a single unified data layer (GTM) -- no direct pixel calls from application code
**Plans**: TBD (deferred — ad platform accounts not yet created)

Plans:
- [ ] 04-01: LGPD consent gate, GTM data layer, all client-side pixels (Meta, GA4, Google Ads, TikTok), UTM capture and passthrough

### Phase 5: CRO Landing Pages
**Goal**: Each ad campaign can direct traffic to a dedicated, high-conversion landing page with urgency/scarcity triggers, built from reusable modular sections that can be A/B tested
**Depends on**: Phase 4
**Requirements**: CRO-03, CRO-04, CRO-05, CRO-06
**Success Criteria** (what must be TRUE):
  1. A landing page for a specific product can be assembled from modular sections (hero, benefits, social proof, offer with CTA, FAQ) without touching shared store code
  2. Countdown timer resets per browser session (evergreen) and is visually tied to the offer section
  3. Simulated purchase pop-up ("Maria de SP comprou ha 3 min") rotates through names/cities at configurable intervals and can be enabled/disabled per landing page
  4. Stock indicator shows a visual meter with configurable quantity and updates the display as the number decreases
**Plans**: TBD

Plans:
- [ ] 05-01: Landing page template system with modular sections, urgency/scarcity CRO components (countdown, stock meter, purchase pop-up)

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation + Yampi SDK | 3/3 | Complete | 2026-03-15 |
| 2. Core Store + Purchase Funnel | 5/5 | Complete | 2026-03-15 |
| 3. Yampi Real Integration | 0/? | Not started | - |
| 4. Tracking Infrastructure | 0/? | Deferred | - |
| 5. CRO Landing Pages | 0/? | Deferred | - |
