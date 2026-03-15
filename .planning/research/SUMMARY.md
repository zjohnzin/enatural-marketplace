# Project Research Summary

**Project:** eNatural Marketplace (GE Naturais) -- Headless E-commerce
**Domain:** Brazilian nutraceutical e-commerce with Yampi backend, conversion-focused paid traffic storefront
**Researched:** 2026-03-14
**Confidence:** HIGH

## Executive Summary

This is a headless e-commerce storefront for Brazilian nutraceuticals (weight loss, testosterone, natural supplements) where Yampi handles the entire backend (catalog, checkout, payments, order management) and the frontend's sole purpose is converting paid mobile traffic into sales. The dominant pattern for this type of product is Next.js with ISR on Vercel, using a Backend-for-Frontend (BFF) layer to proxy all Yampi API calls. Yampi has no JavaScript SDK -- a custom typed wrapper is required. Cart state lives entirely client-side (Zustand + localStorage) because Yampi Checkout is redirect-based: the frontend assembles a URL with purchase tokens and redirects. There is no cart API to sync with. This architecture is well-documented across the industry and the stack choices carry HIGH confidence.

The critical constraint shaping every architectural decision is Yampi's API: 30 requests/minute rate limit on catalog endpoints and a 30-minute GET cache. This means the BFF caching layer is not optional -- it is the single most important technical decision. Without it, the first real ad campaign will bring the storefront down. ISR with 5-15 minute revalidation windows, combined with webhook-driven cache invalidation for stock changes, solves this. The second critical constraint is tracking: Yampi Checkout is an external domain redirect, which breaks browser-side pixel attribution. Server-side CAPI (Meta, Google, TikTok) via Yampi webhooks is mandatory, not a nice-to-have. Without it, 30-70% of purchase conversions are invisible to ad platforms, making campaign optimization impossible.

The primary non-technical risk is ANVISA regulatory compliance. RDC 843/2024 is being actively enforced -- ANVISA suspended and banned supplement brands in November 2025 and March 2026. All product claims must come from the IN 28/2018 positive list. Words like "cura," "trata," "previne" are prohibited. This constraint must be embedded in the copywriting process from day one, not audited after launch. The secondary risk is CRO over-aggression: the "Organic Editorial Minimalism" brand positioning and the health product context demand a trust-first approach. Maximum 2 urgency elements per page. Social proof must use real data only.

## Key Findings

### Recommended Stack

The stack is optimized for a single mission: sub-2-second LCP on Brazilian mobile networks, with reliable cross-platform conversion tracking. Every technology was chosen to minimize client-side JavaScript while maximizing server-side rendering and caching capabilities.

**Core technologies:**
- **Next.js 16.1 + React 19.2 + TypeScript 5.x:** Full-stack framework with ISR for product pages (SEO), React Server Components (40-60% less client JS), Route Handlers for CAPI, Turbopack for DX. Next.js 16 is current stable (Dec 2025 release).
- **Tailwind CSS v4.2:** Replaces 2730+ lines of vanilla CSS. Design tokens from existing `:root` custom properties map directly to Tailwind's `@theme` directive. BEM naming transitions cleanly.
- **Zustand 5.x:** ~1KB cart state management with localStorage persistence. No providers needed, works with RSC architecture.
- **SWR 2.x:** 4.2KB client-side data fetching for search, cart sync, stock checks. 3x smaller than TanStack Query.
- **Custom Yampi SDK (typed wrapper):** No official JS/TS SDK exists (only PHP). Thin wrapper around `api.dooki.com.br/v2/{alias}` with Zod validation.
- **Vercel Pro ($20/mo):** First-class Next.js support, Sao Paulo PoP for Brazilian traffic, ISR + Image Optimization + Edge Middleware. Hobby plan prohibits commercial use.
- **GTM Web + Server-Side Container:** Unified data layer for Meta Pixel, GA4, TikTok Pixel (client) and Meta CAPI, Google Enhanced Conversions, TikTok Events API (server).

**Critical version requirements:** Next.js >= 16.0 (Turbopack stable, React Compiler), Tailwind >= 4.0 (CSS-first config), React >= 19 (Server Components, Suspense).

See: `.planning/research/STACK.md` for full rationale, alternatives considered, and installation commands.

### Expected Features

**Must have (table stakes) -- launch blockers:**
- Product page: photo gallery with zoom, De/Por pricing, kits 1/3/5 potes, benefit accordion, ingredients list, static reviews, guarantee/security seals
- Checkout/Payment: PIX with discount (42-45% of BR transactions), credit card installments, boleto, Yampi Checkout Transparente, conditional free shipping, discount coupons
- Mobile UX (80%+ traffic): sticky bottom CTA (+8-15% conversion), free shipping progress bar, touch-first layout (44px+ tap targets), sub-3s load on 4G, floating WhatsApp button
- Trust/Compliance: LGPD cookie banner (real consent gate, not cosmetic), privacy/terms pages, supplier info (CNPJ, address), ANVISA-compliant claims only
- Tracking minimum: Meta Pixel, Google Ads conversion, GA4 e-commerce events, UTM passthrough to Yampi

**Should have (differentiators) -- high-impact post-launch:**
- CRO elements: recent purchase pop-up (REAL data only), countdown timers (real deadlines only), stock indicators (from Yampi inventory), "best seller" badges
- Yampi-powered: Order Bump (+13% AOV, zero frontend dev), 1-click upsell, cart abandonment recovery (email + SMS), gateway retry, cashback
- Advanced tracking: Meta CAPI, Google Enhanced Conversions, TikTok Events API, server-side GTM container, unified data layer
- UX: skeleton loading, scroll animations, mini cart flyout, add-to-cart toast, PWA

**Defer (v2+) -- explicitly do NOT build:**
- User registration/login (guest checkout only)
- Custom checkout (Yampi handles PCI, fraud, all payment methods)
- Blog/content (SEO is v2; v1 traffic comes from ads)
- Live chat (WhatsApp covers this at zero cost)
- Custom admin panel (Yampi Dashboard exists)
- Real review system (static curated reviews for v1)
- Native mobile app (PWA if anything; traffic is web via ad links)

See: `.planning/research/FEATURES.md` for full feature landscape, Yampi API capabilities reference, and dependency graph.

### Architecture Approach

The architecture is a classic headless commerce BFF pattern: Next.js App Router serves as both the frontend and the API proxy layer. All Yampi API calls flow through server-side Route Handlers (`/api/*`), never from the browser. Product pages are statically generated via ISR with 5-15 minute revalidation. Cart state is client-only (Zustand + localStorage). Checkout is a redirect to Yampi's external checkout domain with pre-assembled purchase token URLs. Tracking uses a dual-layer approach: client-side pixels via GTM for immediate signals, server-side CAPI via Route Handlers for reliability, with event_id-based deduplication.

**Major components:**
1. **Vercel Edge Middleware** -- A/B test routing for landing pages, UTM capture, bot detection
2. **Store Pages (Next.js RSC)** -- Product catalog, PDP, categories, cart UI. Server-rendered, minimal client JS
3. **Landing Page Templates** -- Modular section-based pages for ad traffic. VSL, sales letter, hybrid variants. Pre-built at deploy time
4. **BFF Layer (API Routes)** -- Proxy to Yampi API with caching, transformation, auth. All API keys server-only
5. **Tracking Gateway** -- Server-side event dispatch to Meta CAPI, Google Ads API, TikTok Events API
6. **Yampi Webhook Receiver** -- Processes order.approved, cart.abandoned, payment.denied events. Triggers server-side Purchase tracking

**Key patterns:** BFF Proxy (all Yampi calls through server), ISR (product pages cached at edge), Unified Data Layer (single track() function for all platforms), Modular Landing Pages (section components with A/B variants via Edge Middleware).

See: `.planning/research/ARCHITECTURE.md` for data flow diagrams, component boundaries, and anti-patterns to avoid.

### Critical Pitfalls

The 6 critical pitfalls identified will cause rewrites, legal exposure, or major revenue loss if not addressed:

1. **Yampi API 30-min cache serving stale stock/prices** -- Use `skipCache=true` on PDP and cart validation. Cache listings acceptably. Maintain local stock shadow via webhooks. Never show exact stock counts from cached responses.
2. **Yampi API 30 req/min rate limit breaking storefront under ad traffic** -- BFF caching layer is mandatory from day one. ISR reduces API calls to 1 per revalidation period. Never call Yampi API from browser.
3. **Purchase attribution lost in Yampi Checkout redirect** -- Pass fbclid, fbc cookies, ALL UTM params, and event_id via Yampi metadata parameters. Configure Meta Pixel in Yampi checkout settings. Use CAPI as parallel safety net.
4. **No server-side CAPI = 30-70% conversion data loss** -- Yampi's built-in pixel is browser-only. Build webhook-driven CAPI pipeline: order.approved webhook triggers server-side Purchase to Meta/Google/TikTok. Non-negotiable for 2026.
5. **ANVISA regulatory violations in product claims** -- Only use claims from IN 28/2018 positive list. No "cura," "trata," "previne." All products must have active ANVISA notification. Compliance checklist before ANY content publishes.
6. **LGPD non-compliance with tracking pixels** -- Real consent gate: NO scripts load until explicit opt-in. Granular categories (analytics vs marketing). "Reject all" must be same effort as "Accept all."

**Additional high-impact pitfalls:** iOS Safari sticky CTA blocked by toolbar (use `env(safe-area-inset-bottom)`), fake social proof destroying trust (defer to post-launch with real data), CRO over-aggression backfiring in health context (max 2 urgency elements), missing PIX/installment display on PDP (show payment options before checkout).

See: `.planning/research/PITFALLS.md` for all 16 pitfalls with detection methods, prevention strategies, and phase-specific warnings.

## Implications for Roadmap

Based on combined research, the architecture dependencies and feature priorities dictate a 6-phase structure. The ordering is driven by hard technical dependencies (BFF before store, store before tracking, tracking before landing pages) and the business constraint that ads cannot run until tracking is verified end-to-end.

### Phase 1: Foundation + BFF Layer
**Rationale:** Everything depends on the Yampi integration layer. Store pages cannot render without product data. The BFF caching strategy must be designed around the 30 req/min rate limit from day one -- retrofitting later means rewriting all data fetching.
**Delivers:** Next.js project with App Router, design system migration (CSS custom properties to Tailwind `@theme`), Yampi typed SDK wrapper, BFF API routes with hybrid caching (ISR + skipCache for critical paths), OAuth token refresh, webhook receiver skeleton with async processing.
**Addresses:** Yampi API integration (foundation for all product data)
**Avoids:** Pitfall #1 (stale cache), #2 (rate limits), #12 (token expiry), #15 (webhook timeout)

### Phase 2: Core Store + Mobile UX
**Rationale:** With the BFF layer working, build the complete purchase funnel. This phase produces a shippable store that can accept orders. Mobile-first is non-negotiable: 80%+ of traffic comes from social ad clicks on phones.
**Delivers:** Product listing page (ISR, category filters), PDP (gallery, pricing with PIX/installments, kits, benefits, reviews, trust badges), cart (Zustand + localStorage), checkout redirect (Yampi URL assembly with UTM passthrough), sticky CTA with `env(safe-area-inset-bottom)`, free shipping progress bar, WhatsApp button, LGPD cookie banner.
**Addresses:** All table-stakes product page features, checkout/payment display, mobile UX, trust/compliance elements
**Avoids:** Pitfall #8 (iOS Safari CTA), #9 (missing PIX/installments), #10 (CSR killing SEO), #11 (CRO over-aggression), #16 (WhatsApp/CTA overlap)

### Phase 3: Tracking Infrastructure
**Rationale:** Tracking must be verified working end-to-end BEFORE spending any money on ads. A single week of broken attribution can waste thousands. The consent gate (LGPD) must be built before any pixels are implemented, not after.
**Delivers:** LGPD consent gate (blocks all scripts until opt-in), unified data layer with track() function, client-side pixels (Meta, GA4, Google Ads, TikTok via GTM), server-side tracking endpoint (`/api/track`), Meta CAPI integration, Google Enhanced Conversions, TikTok Events API (server-only, no dedup), event_id generation and dedup strategy, UTM persistence across checkout redirect.
**Addresses:** All tracking table-stakes + advanced tracking differentiators
**Avoids:** Pitfall #3 (attribution loss in redirect), #4 (no CAPI = data loss), #6 (LGPD non-compliance), #13 (dedup failure), #14 (in-app browser failures)

### Phase 4: Webhook Pipeline + Purchase Verification
**Rationale:** Server-side Purchase events are the definitive conversion signal. They use the same tracking infrastructure from Phase 3 but are triggered by Yampi webhooks (external events, not user actions). UTM/metadata passthrough must be verified working before ad spend begins.
**Delivers:** Yampi webhook handlers (order.approved, payment.denied, cart.abandoned), webhook signature validation, server-side Purchase events to all 3 ad platforms, end-to-end funnel verification (storefront click -> Yampi checkout -> webhook -> CAPI Purchase), attribution validation in Meta Events Manager / Google Ads / TikTok Ads.
**Addresses:** Purchase tracking completion, attribution verification
**Avoids:** Pitfall #3 (attribution loss -- final verification), #15 (webhook 5s timeout -- async processing)

### Phase 5: Landing Page System + A/B Testing
**Rationale:** Ad traffic needs dedicated, high-conversion landing pages separate from the main store. Landing pages are the entry point for all paid traffic. They must be built AFTER tracking is verified so every variant test produces reliable data.
**Delivers:** Landing page template framework with modular section components (HeroVideo, PricingTable, UrgencyBar, SocialProof, StickyCTA, FAQ, TrustBar), Edge Middleware A/B routing with cookie-based persistence, landing page content configuration per product/audience, complete ad-to-checkout flow (UTM capture -> landing page -> checkout -> webhook -> CAPI).
**Addresses:** Landing page templates, A/B testing, CRO elements (within trust-first constraints)
**Avoids:** Pitfall #5 (ANVISA claims -- compliance checklist for all LP copy), #7 (fake social proof -- use real data or defer), #11 (CRO over-aggression -- max 2 urgency elements)

### Phase 6: Optimization + Recovery + Scale
**Rationale:** Optimization requires baseline metrics and real traffic data. Cart recovery and advanced CRO elements depend on having real order history. This phase turns the store from "functional" to "high-performing."
**Delivers:** Cart abandonment recovery (Yampi native email + SMS config), social proof from real orders (replace static reviews), stock-based scarcity indicators (real Yampi inventory), performance monitoring (Core Web Vitals via Vercel Speed Insights), conversion dashboards, PWA shell, WhatsApp Business API integration (if volume justifies cost).
**Addresses:** Phase 2 CRO differentiators, Phase 4 polish features from FEATURES.md
**Avoids:** Pitfall #7 (fake social proof -- now using real data)

### Phase Ordering Rationale

- Phase 1 before 2: BFF + Yampi API is the backbone. Store pages cannot render without product data. The caching strategy must be correct from day one because it touches every data-fetching call.
- Phase 2 before 3: Tracking requires user events (view product, add to cart, begin checkout). Those events do not exist without store functionality.
- Phase 3 before 4: Webhooks fire server-side Purchase events using the same tracking infrastructure. Building the CAPI pipeline first means webhooks just need to call the existing track() function.
- Phase 4 before 5: Landing pages drive ad traffic. UTM passthrough must be verified working end-to-end before spending ad budget. One week of broken tracking wastes thousands.
- Phase 5 before 6: Optimization requires baseline metrics. Landing pages must be live with real traffic to measure what to optimize.

### Research Flags

**Phases likely needing deeper research during planning:**
- **Phase 1:** Yampi API response schemas need live validation. Token refresh flow, webhook signature format, and `skipCache` behavior under load need testing against real API.
- **Phase 3:** TikTok Events API lacks deduplication support (confirmed). Meta CAPI event_id passthrough via Yampi `metadata[]` params needs live validation. GTM server-side container hosting costs and setup on GCP need scoping.
- **Phase 5:** VSL video embedding behavior in Instagram/Facebook/TikTok in-app browsers. Edge Middleware A/B test cookie interaction with CDN caching. Section component composition patterns for landing page variants.

**Phases with standard patterns (skip research-phase):**
- **Phase 2:** Next.js ISR product pages, Zustand cart, responsive mobile-first CSS, Yampi checkout URL assembly -- all well-documented with multiple reference implementations.
- **Phase 4:** Webhook processing with async acknowledgment is a standard serverless pattern. Yampi webhook format is documented.
- **Phase 6:** Performance monitoring, PWA, cart recovery configuration -- established patterns with official documentation.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All technologies verified with official docs. Next.js 16.1 stable, Tailwind v4.2 released, Vercel Pro pricing confirmed. Yampi API docs verified at docs.yampi.com.br. |
| Features | HIGH | Feature landscape cross-referenced with Yampi capabilities, Brazilian market data (PIX at 42-45%), CRO benchmarks from multiple sources. ANVISA regulatory framework verified via government sources. |
| Architecture | MEDIUM-HIGH | BFF pattern, ISR, and checkout redirect flow confirmed via official docs. Yampi API endpoint patterns verified but exact response schemas need live API validation. Cart state as client-only is the correct decision given Yampi's redirect-based checkout with no Cart API. |
| Pitfalls | HIGH | Critical pitfalls verified with official sources: Yampi rate limits and cache from developer portal, CAPI data loss from Meta/Rockads/Littledata, ANVISA enforcement from government news. iOS Safari safe-area-inset from Apple docs. |

**Overall confidence:** HIGH

### Gaps to Address

- **Yampi API response schemas:** Documentation shows endpoint patterns but not full response shapes. Need live API calls during Phase 1 to build accurate Zod schemas. Mitigation: allocate time in Phase 1 for API exploration and schema building.
- **Yampi webhook payload format:** Webhook event names (order.approved, cart.abandoned) are known but exact payload structure needs verification. Mitigation: use Yampi's webhook testing tools in dashboard during Phase 1.
- **Yampi Checkout Transparente vs redirect:** FEATURES.md mentions "checkout transparente" (embedded in frontend) but ARCHITECTURE.md models redirect-based checkout. Yampi supports both. Decision: start with redirect (simpler, faster to ship), evaluate embedded checkout as Phase 6 optimization if conversion data shows high drop-off at redirect.
- **TikTok Events API deduplication:** Confirmed that TikTok does NOT support event deduplication. Must choose server-only OR client-only per event type for TikTok. Recommendation: server-only for Purchase (most reliable), client-only for ViewContent/AddToCart (faster signal).
- **GTM server-side container cost:** Estimated $10-30/month on GCP Cloud Run but not validated. Could use Cloudflare Zaraz (free tier) as alternative. Decision needed during Phase 3 planning.
- **ANVISA product notification status:** All supplements must have active ANVISA notification since September 2025. Need to verify GE Naturais products are registered before building product pages. Mitigation: request ANVISA notification numbers from business team during Phase 1.
- **SKU purchase_token field:** How to programmatically retrieve the purchase token per SKU from the Yampi API (needed for checkout URL assembly). Likely in SKU response but field name unconfirmed. Inspect first real API response during Phase 1.
- **Yampi rate limit burst behavior:** 30 req/min is documented but retry behavior, backoff headers, and burst allowance are unknown. Test empirically or contact Yampi support during Phase 1.

## Sources

### Primary (HIGH confidence)
- [Yampi API Documentation](https://docs.yampi.com.br) -- API v2 endpoints, rate limits, caching, authentication
- [Yampi Help Center](https://help.yampi.com.br) -- Checkout link format, UTM passthrough, pixel events, metadata
- [Next.js 16 Blog](https://nextjs.org/blog/next-16) -- Framework capabilities, Turbopack, React Compiler
- [Next.js 16.1 Release](https://nextjs.org/blog/next-16-1) -- Latest stable, Turbopack FS caching
- [Vercel Edge Network](https://vercel.com/docs/edge-network/regions) -- Sao Paulo PoP, Pro plan pricing
- [Meta CAPI Documentation](https://developers.facebook.com/docs/marketing-api/conversions-api/) -- Event deduplication, hashing requirements
- [Meta Event Deduplication](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/) -- Dedup requirements
- [ANVISA Supplement Enforcement](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/) -- Active enforcement actions Nov 2025, Mar 2026
- [Vercel ISR Documentation](https://nextjs.org/docs/pages/guides/incremental-static-regeneration) -- Static regeneration patterns
- [Vercel Edge Middleware A/B Testing](https://vercel.com/blog/ab-testing-with-nextjs-and-vercel) -- Cookie-based A/B splits

### Secondary (MEDIUM confidence)
- [Rockads - CAPI vs Pixel](https://blog.rockads.com/capi-vs-pixel/) -- 61-72% mobile conversion data loss without CAPI
- [PIX E-commerce BR 2026](https://www.ecommercebrasil.com.br/artigos/e-commerce-sem-friccao-as-tendencias-que-vao-dominar-os-pagamentos-em-2026) -- PIX at 42-45% share
- [Baymard - Cart Abandonment](https://baymard.com/blog/ecommerce-checkout-usability-report-and-benchmark) -- 85.65% mobile abandonment rate
- [Sticky CTA AB Test](https://growthrock.co/sticky-add-to-cart-button-example/) -- 5.2% conversion lift in supplement store
- [TikTok Events API](https://ads.tiktok.com/help/article/events-api) -- No event deduplication support confirmed
- [WooshPay - Brazil Payments](https://www.wooshpay.com/resources/knowledge/2025/11/24/brazil-payment-methods-ecosystem-pix-on-top-local-cards-still-critical-boleto-not-dead/) -- PIX at 40% share, installments essential
- [Securiti - LGPD Cookies](https://securiti.ai/blog/lgpd-cookies/) -- LGPD cookie consent requirements
- [MarTech - CRO Backfire](https://martech.org/3-popular-cro-tactics-can-backfire-terribly/) -- Urgency/scarcity backfire patterns

### Tertiary (needs validation)
- Yampi API exact response schemas -- documented endpoints but not full response shapes; needs live API testing
- GTM server-side container cost on GCP -- estimated $10-30/mo; needs actual provisioning to confirm
- Yampi webhook exact payload format -- event types known but field-level structure needs verification
- SKU purchase_token field location in API response -- needs live API inspection
- Yampi rate limit burst behavior and backoff headers -- needs empirical testing

---
*Research completed: 2026-03-14*
*Ready for roadmap: yes*
