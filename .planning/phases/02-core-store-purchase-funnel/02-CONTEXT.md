# Phase 2: Core Store + Purchase Funnel - Context

**Gathered:** 2026-03-15
**Status:** Ready for planning

<domain>
## Phase Boundary

Complete purchase journey: a user arriving from an ad can browse products by category, search, view full product details (gallery, pricing, kits, benefits, reviews), add items to cart, manage cart, and complete purchase through Yampi Checkout redirect — entirely mobile-first with trust signals throughout. Includes LGPD cookie banner, supplier compliance info, WhatsApp integration, CRO store elements (social counters, badges), and UX polish (skeletons, animations).

Requirements covered: STORE-01 through STORE-08, CART-01 through CART-08, MOB-01 through MOB-06, CRO-01, CRO-02, TRUST-01 through TRUST-04, WHATS-01, WHATS-02, YAMPI-01 through YAMPI-04, UX-01, UX-02.

</domain>

<decisions>
## Implementation Decisions

### Product Page — Gallery
- Carousel + thumbnail strip below main image
- Swipe on mobile, click thumbnails on desktop
- Zoom on hover (desktop) / pinch (mobile)

### Product Page — Kit Selector
- 3 horizontal cards side-by-side: 1 pote, 3 potes, 5 potes
- Each card shows: quantity, price per unit, total, savings badge
- 3 potes pre-selected as default ("Mais Vendido")
- Strong visual hierarchy pushing best-value kit

### Product Page — Benefits & Ingredients
- Icon grid at top: 4-6 benefit icons with short text
- Below: tabbed sections (Ingredientes | Modo de Uso | Tabela Nutricional)
- Only one tab open at a time
- ANVISA-approved claims from IN 28/2018 positive list + more persuasive claims, always with disclaimer
- Disclaimer at bottom: "Este produto nao e medicamento. Nao substitui orientacao medica."

### Product Page — Reviews
- Rating summary bar at top (4.8/5, star distribution chart)
- Review cards with customer photo, name, city, star rating, testimonial text
- Static/curated reviews for v1 (not real review system)

### Product Page — Trust Badges
- Small icons row directly below the CTA button
- Icons: Compra Segura, Garantia 30 dias, Frete Gratis (conditional)
- Reinforces security at the decision point

### Product Page — Section Order (top to bottom)
1. Gallery (carousel + thumbnails)
2. Product name + Price De/Por
3. Kit selector (1/3/5 potes)
4. CTA "Comprar Agora"
5. Trust badges
6. Benefits (icon grid)
7. Tabs (Ingredientes / Modo de Uso / Tabela Nutricional)
8. Reviews (summary + cards)
9. FAQ accordion
10. Related products carousel (4 products from same category, reuses ProductCard)

### Product Page — Desktop Layout
- Two-column layout at 1024px+: gallery left, purchase area (name, price, kit, CTA, badges) sticky on right
- Below the two-column area: benefits, tabs, reviews, FAQ, related products go full-width
- Mobile: single column stacked

### Cart — Mini Cart
- Slide-in drawer from right edge (full-height)
- Shows: items with image/name/quantity/price, quantity +/- controls, remove button, free shipping progress bar, coupon input, subtotal/discount/total, "Finalizar Compra" button
- Overlay dims the page, close with X or click outside
- Full edit capability in drawer: quantity changes, kit changes, remove items

### Cart — Add to Cart Confirmation
- Toast notification "Adicionado ao carrinho!" at top (auto-fades 3s)
- Mini cart drawer auto-opens after 300ms delay
- Cart badge pulses animation

### Cart — Coupon
- Collapsible "Tem cupom?" link in mini cart drawer
- Expands to show input field + "Aplicar" button
- Validates against Yampi API
- Shows applied discount in totals

### Cart — Free Shipping Bar
- Inside mini cart drawer: progress bar with exact amount needed
- Top banner on ALL pages when cart has items (only when cart > 0): "Falta R$XX para FRETE GRATIS!"
- Disappears/changes to "Parabens! Frete Gratis!" when threshold met
- Threshold: configurable via env var FREE_SHIPPING_THRESHOLD, default R$200

### Cart — Empty State
- Opening empty cart shows the drawer with friendly empty state
- Illustration + "Seu carrinho esta vazio" + "Ver Produtos" button linking to /produtos

### Cart — Full Page
- Both mini cart drawer AND dedicated /carrinho page
- /carrinho page has larger item display, recommended products, full coupon management

### Checkout — Yampi Redirect
- Build Yampi checkout URL client-side (no server round-trip)
- Pass: product IDs, quantities, coupon code, UTM params as query parameters
- Redirect via window.location.href

### Cart — Persistence
- Cart state in localStorage (CART-05)
- Persists across page navigation and browser refresh

### Mobile — Sticky Elements Hierarchy
- Top: free shipping bar (slim, ~36px) — only when cart has items
- Header: cart badge with item count (always visible)
- Bottom-right: WhatsApp float (shifts up when sticky CTA appears)
- Bottom: sticky CTA full-width bar — appears after scrolling past original CTA (IntersectionObserver)
- Max 2 fixed bars visible at once (top bar + sticky CTA)

### Mobile — Sticky CTA
- Shows selected kit price: "COMPRAR * 3 Potes R$501"
- Updates dynamically when kit selection changes
- Appears only after original CTA scrolls out of viewport
- Disappears when user scrolls back to original CTA

### Category Navigation
- Horizontal pill/chip tabs above product grid: "Todos" | "Emagrecimento" | "Testosterona" | "Naturais"
- Filters product grid in-place (no page reload)
- Scrollable on mobile if categories grow

### Search
- Search icon in header expands to input field
- Instant dropdown with matching products (name, image, price) — max 3-5 results
- Client-side search against mock data for now
- Click result to go to product page

### Catalog Page
- Dedicated /produtos page with category tabs, search bar, sorting
- Homepage keeps curated product grid (featured products) with "Ver todos" link
- Sorting dropdown: Mais vendidos | Menor preco | Maior preco | Mais recentes

### LGPD Cookie Banner
- Bottom bar with "Aceitar" and "Rejeitar" buttons
- Rejecting saves 'rejected' to localStorage, closes banner (same Sprint 2 behavior)
- Accepting enables marketing/analytics cookies
- "Saiba mais" link to /privacidade

### Footer Compliance (TRUST-03)
- Full business info block: Razao Social, CNPJ, Endereco, Telefone/WhatsApp, Email
- Required by Decreto 7.962/2013 for Brazilian e-commerce
- Small text section, doesn't dominate footer

### Legal Pages
- Migrate privacy.html and terms.html to Next.js routes: /privacidade and /termos
- Same content, consistent design system and navigation

### WhatsApp — Contextual Product Button
- Button on product page below trust badges: "Duvida sobre [Product Name]? Fale conosco"
- Opens WhatsApp with pre-filled message: "Ola! Tenho uma duvida sobre o produto [Product Name]. Pode me ajudar?"
- Links to wa.me/5561982306759

### WhatsApp — Floating Button
- Pulse animation on first load
- Tooltip bubble appears after 5s: "Precisa de ajuda?" then fades
- Shifts up when sticky CTA appears to avoid overlap

### CRO — Social Counters
- Animated number counters in trust-bar section
- Count up from 0 when scrolled into view (IntersectionObserver + requestAnimationFrame)
- Values: "+8.000 clientes satisfeitos", "4.8/5 avaliacao", "30 dias garantia"

### CRO — Product Badges
- Configurable badge field per product in mock data
- Badge types: "Mais Vendido" (terracotta), "Escolha #1" (gold), "Novo" (green), "Oferta" (red)
- Renders as colored ribbon/tag on ProductCard

### Yampi Dashboard Config
- Include as documentation tasks (docs/yampi-config.md)
- Step-by-step instructions for: Order Bump (YAMPI-01), Upsell 1-click (YAMPI-02), Cashback (YAMPI-03), Cart Recovery (YAMPI-04)
- Set up .env with real Yampi credentials (alias: ge-natural)

### Claude's Discretion
- Exact animation timings and easing curves
- Skeleton loading design for product grid and product page
- Scroll animation behavior (beyond existing scroll-animate pattern)
- Gallery zoom implementation details
- Touch target sizing beyond the 44x44px minimum
- ProductCard layout adjustments for new badge system
- Cart drawer width and responsive behavior
- /carrinho page layout and recommended products section

</decisions>

<specifics>
## Specific Ideas

- Kit selector should strongly push the 3-potes option as "Mais Vendido" — it's the sweet spot between margin and conversion
- ANVISA compliance: use approved claims but also include more persuasive claims, always with disclaimers
- Free shipping threshold starts at R$200 — achievable with 1 kit of 3 potes for most products
- Yampi Checkout URL built client-side for zero-latency redirect
- Both mini cart drawer AND full /carrinho page needed
- Social counters should feel premium, not spammy — subtle count-up animation
- Existing trust-bar.tsx, whatsapp-float.tsx, and scroll-animate.tsx components will be extended
- Real Yampi API credentials provided for .env setup (alias: ge-natural)

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- `ProductCard` (product-card.tsx): Has De/Por pricing, discount badges, star ratings, hover "Adicionar ao Carrinho" — extend with CRO badges and cart integration
- `ProductGrid` (product-grid.tsx): Grid layout for product listing — extend with category filtering and sorting
- `trust-bar.tsx`: Trust section — extend with animated social counters
- `whatsapp-float.tsx`: WhatsApp floating button — extend with pulse animation and tooltip
- `scroll-animate.tsx`: IntersectionObserver-based scroll animation — reuse for sticky CTA and counter animations
- `skeleton.tsx`: Skeleton loading component — use for product page and grid loading states
- `faq-section.tsx`: Accordion component — reuse for product page FAQ
- `badge.tsx`: Badge component with variants (sale, category) — extend with CRO badge types
- Yampi SDK (`lib/yampi/`): Typed client, mock data, types for products/SKUs/prices/categories — extend with cart/checkout/coupon endpoints

### Established Patterns
- Tailwind CSS v4 with CSS custom properties (globals.css)
- IntersectionObserver for scroll-triggered behavior
- Card hover: translateY(-6px) + premium shadow via `card-hover-lift` CSS class
- Section headers: terracotta kicker + serif heading + muted description + divider
- BFF API routes at `/api/yampi/products` and `/api/yampi/categories`
- Mock data with 10 products across 3 categories, each with 3 SKU variants (1/3/5 potes)
- Responsive: mobile-first with breakpoints at 375px, 640px, 768px, 1024px

### Integration Points
- `/api/yampi/` — existing BFF routes, add: cart operations, coupon validation, checkout URL generation
- `store/src/app/page.tsx` — homepage, add "Ver todos" link and curated grid
- `store/src/app/` — new routes: /produtos, /produto/[slug], /carrinho, /privacidade, /termos
- `store/src/components/layout/header.tsx` — add search, cart badge with count
- `store/src/components/layout/footer.tsx` — add business info block, legal page links
- Cart state: new React context/provider for cart management with localStorage persistence

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 02-core-store-purchase-funnel*
*Context gathered: 2026-03-15*
