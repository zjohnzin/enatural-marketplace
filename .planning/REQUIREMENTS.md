# Requirements: eNatural Marketplace

**Defined:** 2026-03-14
**Core Value:** Converter trafego pago em vendas de nutraceuticos com a maior taxa de conversao possivel, combinando experiencia visual premium/organica com gatilhos de conversao agressivos

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Foundation & Yampi Integration

- [ ] **FOUND-01**: BFF (Backend-for-Frontend) proxy layer that caches Yampi API responses and respects 30 req/min rate limit
- [ ] **FOUND-02**: Custom Yampi API typed wrapper (SDK) for products, SKUs, prices, images, kits, categories, stock, shipping
- [ ] **FOUND-03**: Design system migrated from current brand (DM Serif Display + Outfit, green/terracotta/creme palette, BEM conventions adapted to new stack)
- [ ] **FOUND-04**: Responsive layout system mobile-first (breakpoints: 375px, 640px, 768px, 1024px)

### Store — Catalog & Navigation

- [ ] **STORE-01**: User can browse product catalog with categories (emagrecimento, testosterona, naturais)
- [ ] **STORE-02**: User can search for products by name
- [ ] **STORE-03**: User can view individual product page with full gallery (3-5 photos, zoom on hover/pinch)
- [ ] **STORE-04**: User can see price De/Por with visible discount percentage
- [ ] **STORE-05**: User can select kit options with progressive savings (1 pote, 3 potes, 5 potes)
- [ ] **STORE-06**: User can read product benefits with icons, mechanism of action, ingredients, and nutritional table
- [ ] **STORE-07**: User can read curated static reviews with photos, names, and results
- [ ] **STORE-08**: User can see trust badges (SSL, compra segura, garantia 30 dias) above the fold

### Store — Cart & Checkout

- [ ] **CART-01**: User can add products/kits to cart from product page
- [ ] **CART-02**: User can view mini cart flyout (preview without leaving page) with items, total, and checkout CTA
- [ ] **CART-03**: User can see cart badge with item count in header (persistent)
- [ ] **CART-04**: User sees toast notification when item is added to cart
- [ ] **CART-05**: Cart state persists in localStorage across page navigation and browser refresh
- [ ] **CART-06**: User is redirected to Yampi Checkout Transparente with pre-populated cart (PIX com desconto, cartao parcelado, boleto, PIX Parcelado/Pagaleve)
- [ ] **CART-07**: User can apply discount coupon (integrated with Yampi API)
- [ ] **CART-08**: User sees free shipping progress bar ("Falta R$XX para FRETE GRATIS") updating in real-time

### Mobile UX (80%+ do trafego)

- [ ] **MOB-01**: Sticky CTA button ("COMPRAR AGORA") fixed at bottom of screen, appears after scrolling past original CTA
- [ ] **MOB-02**: Free shipping progress bar fixed at top while navigating
- [ ] **MOB-03**: WhatsApp floating button fixed at bottom-right corner
- [ ] **MOB-04**: Mini cart badge fixed in header
- [ ] **MOB-05**: All touch targets minimum 44x44px with generous spacing
- [ ] **MOB-06**: LCP < 2.5s on 4G connection, FID < 100ms (Core Web Vitals)

### CRO — Loja Principal (trust-first)

- [ ] **CRO-01**: Animated social counters ("+X.000 clientes satisfeitos", "4.8/5 avaliacao") on store and landing pages
- [ ] **CRO-02**: "Mais Vendido" / "Escolha #1" badges on product cards (configurable per product)

### CRO — Landing Pages (ads-only, urgency/scarcity)

- [ ] **CRO-03**: Pop-up de compra recente ("Maria de SP comprou ha 3 min") with simulated rotation of names/cities
- [ ] **CRO-04**: Countdown timer (evergreen, resets per session) tied to offer
- [ ] **CRO-05**: Simulated limited stock indicator ("Apenas X unidades disponiveis") with visual meter
- [ ] **CRO-06**: Landing page template system with modular sections for A/B testing (hero/VSL + benefits + proof + offer + FAQ)

### Tracking & Analytics

- [ ] **TRACK-01**: Meta Pixel with events: PageView, ViewContent, AddToCart, InitiateCheckout
- [ ] **TRACK-02**: GA4 e-commerce events: view_item, add_to_cart, begin_checkout
- [ ] **TRACK-03**: Google Ads conversion tracking via GTM
- [ ] **TRACK-04**: TikTok Pixel with standard e-commerce events
- [ ] **TRACK-05**: UTM parameters captured from URL, persisted in sessionStorage, passed to Yampi checkout
- [ ] **TRACK-06**: Unified data layer (GTM) as single source of truth for all pixels
- [ ] **TRACK-07**: LGPD consent gate: pixels only fire after cookie consent

### Trust & Compliance

- [ ] **TRUST-01**: Cookie banner LGPD with granular consent (analytics vs marketing cookies)
- [ ] **TRUST-02**: Privacy policy and terms of use pages (existing, adapted to new structure)
- [ ] **TRUST-03**: Supplier information visible in footer (razao social, CNPJ, endereco, contato)
- [ ] **TRUST-04**: All health claims comply with ANVISA IN 28/2018 positive list only (no "cura", "trata", "previne")

### WhatsApp

- [ ] **WHATS-01**: Floating WhatsApp button with pre-filled message linking to 5561982306759
- [ ] **WHATS-02**: Contextual WhatsApp button on product page ("Duvida sobre [Produto]? Fale conosco")

### Yampi Dashboard Features (config, zero frontend code)

- [ ] **YAMPI-01**: Order Bump configured in Yampi dashboard (complementary product offer at checkout)
- [ ] **YAMPI-02**: Upsell 1-click pos-compra configured in Yampi dashboard
- [ ] **YAMPI-03**: Cashback configured in Yampi dashboard for repeat purchase incentive
- [ ] **YAMPI-04**: Cart recovery data captured and stored for custom recovery flows (email, WhatsApp, SMS under owner control)

### UX Polish

- [ ] **UX-01**: Skeleton loading (shimmer) on product grids and product page during data fetch
- [ ] **UX-02**: Scroll animations (fade-in) respecting prefers-reduced-motion

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Server-Side Tracking

- **TRACK-08**: Server-side GTM container on Cloud Run (~$10-30/mo)
- **TRACK-09**: Meta Conversions API (CAPI) with event_id deduplication
- **TRACK-10**: Google Ads Enhanced Conversions server-side
- **TRACK-11**: TikTok Events API (server-only, no dedup support)

### WhatsApp Advanced

- **WHATS-03**: WhatsApp Business API automated cart recovery (30min after abandonment)
- **WHATS-04**: WhatsApp post-sale automated follow-up

### Content & SEO

- **SEO-01**: Blog/content section for organic search traffic
- **SEO-02**: Product structured data (JSON-LD) for Google Shopping

### User Accounts

- **USER-01**: User login/registration with order history
- **USER-02**: Saved addresses and payment preferences
- **USER-03**: Reorder functionality

### Reviews System

- **REV-01**: Real review system integrated with orders (replace static reviews)
- **REV-02**: Photo/video upload in reviews
- **REV-03**: Review moderation dashboard

### PWA

- **PWA-01**: Full PWA with offline shell and install prompt
- **PWA-02**: Push notifications for offers and order updates

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Admin panel proprio | Yampi Dashboard cobre 100% da gestao (produtos, pedidos, estoque) |
| Checkout proprio (processar pagamento) | Yampi processa PIX, cartao, boleto, BNPL — PCI compliance incluso |
| App mobile nativo | 80%+ do trafego eh web mobile via ads. PWA cobre install prompt |
| Chat ao vivo (Intercom, Zendesk) | WhatsApp cobre atendimento com custo zero e 93% alcance BR |
| Login obrigatorio antes da compra | Fricao massiva: cada campo = -3% conversao. Guest checkout via Yampi |
| Claims de saude fora da IN 28/2018 | ANVISA RDC 843/2024 proibe. Multa + apreensao de produtos |
| Video posts/conteudo rich media | Complexidade de storage/bandwidth. Foco em conversao, nao conteudo |
| Multiplas variacoes por produto (20+ SKUs) | Paradoxo da escolha. Maximo 3-5 opcoes (kits 1/3/5) |
| Fake countdown que nunca zera na loja | Destroi confianca. Evergreen por sessao nas landing pages apenas |
| Pop-up de email no primeiro segundo | Trafego pago eh quente. Pop-up interrompe jornada de compra |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 | TBD | Pending |
| FOUND-02 | TBD | Pending |
| FOUND-03 | TBD | Pending |
| FOUND-04 | TBD | Pending |
| STORE-01 | TBD | Pending |
| STORE-02 | TBD | Pending |
| STORE-03 | TBD | Pending |
| STORE-04 | TBD | Pending |
| STORE-05 | TBD | Pending |
| STORE-06 | TBD | Pending |
| STORE-07 | TBD | Pending |
| STORE-08 | TBD | Pending |
| CART-01 | TBD | Pending |
| CART-02 | TBD | Pending |
| CART-03 | TBD | Pending |
| CART-04 | TBD | Pending |
| CART-05 | TBD | Pending |
| CART-06 | TBD | Pending |
| CART-07 | TBD | Pending |
| CART-08 | TBD | Pending |
| MOB-01 | TBD | Pending |
| MOB-02 | TBD | Pending |
| MOB-03 | TBD | Pending |
| MOB-04 | TBD | Pending |
| MOB-05 | TBD | Pending |
| MOB-06 | TBD | Pending |
| CRO-01 | TBD | Pending |
| CRO-02 | TBD | Pending |
| CRO-03 | TBD | Pending |
| CRO-04 | TBD | Pending |
| CRO-05 | TBD | Pending |
| CRO-06 | TBD | Pending |
| TRACK-01 | TBD | Pending |
| TRACK-02 | TBD | Pending |
| TRACK-03 | TBD | Pending |
| TRACK-04 | TBD | Pending |
| TRACK-05 | TBD | Pending |
| TRACK-06 | TBD | Pending |
| TRACK-07 | TBD | Pending |
| TRUST-01 | TBD | Pending |
| TRUST-02 | TBD | Pending |
| TRUST-03 | TBD | Pending |
| TRUST-04 | TBD | Pending |
| WHATS-01 | TBD | Pending |
| WHATS-02 | TBD | Pending |
| YAMPI-01 | TBD | Pending |
| YAMPI-02 | TBD | Pending |
| YAMPI-03 | TBD | Pending |
| YAMPI-04 | TBD | Pending |
| UX-01 | TBD | Pending |
| UX-02 | TBD | Pending |

**Coverage:**
- v1 requirements: 48 total
- Mapped to phases: 0
- Unmapped: 48

---
*Requirements defined: 2026-03-14*
*Last updated: 2026-03-14 after initial definition*
