# Phase 2: Core Store + Purchase Funnel - Research

**Researched:** 2026-03-15
**Domain:** Next.js 15 e-commerce (product catalog, cart, checkout redirect, mobile UX, CRO)
**Confidence:** HIGH

## Summary

Phase 2 transforms the existing Phase 1 foundation (Next.js 15, Yampi SDK, design system, mock data with 10 products) into a fully functional purchase journey. The existing codebase already provides: typed Yampi SDK with mock/real toggle, BFF API routes with caching and rate limiting, ProductCard and ProductGrid components, header with search input shell, footer, WhatsApp float, trust bar, scroll animations, skeleton loading component, and a comprehensive design token system (colors, shadows, radii, animations) in globals.css.

The architecture is split into three implementation domains: (1) product catalog with category filtering, search, and a rich product detail page; (2) cart system with React Context + localStorage persistence, mini cart drawer, full cart page, and Yampi checkout redirect; (3) mobile UX polish including sticky CTA, free shipping bar, WhatsApp enhancements, trust/compliance (LGPD, ANVISA), and CRO elements. All development uses mock data (YAMPI_USE_MOCKS=true) with the existing 10 products across 3 categories and 3 SKU variants per product (1/3/5 potes).

**Primary recommendation:** Build the CartContext provider first (it is consumed by nearly every component in the phase), then product pages (catalog + detail), then cart UI (drawer + full page + checkout redirect), then mobile/CRO/compliance layers. Keep all cart state client-side with React Context + useReducer + localStorage. For Yampi checkout redirect, use the Yampi public cart API (`POST /v2/public/shopify/cart` or equivalent loja-virtual endpoint) to obtain a `checkout_direct_url` then redirect with UTMs appended.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Gallery**: Carousel + thumbnail strip below main image; swipe on mobile, click thumbnails on desktop; zoom on hover (desktop) / pinch (mobile)
- **Kit Selector**: 3 horizontal cards side-by-side (1 pote, 3 potes, 5 potes); each shows quantity, price per unit, total, savings badge; 3 potes pre-selected as default ("Mais Vendido")
- **Benefits & Ingredients**: Icon grid at top (4-6 benefit icons), tabbed sections below (Ingredientes | Modo de Uso | Tabela Nutricional), ANVISA-approved claims + disclaimers
- **Reviews**: Static/curated for v1 (not real review system); rating summary bar + review cards with photo, name, city, stars, text
- **Trust Badges**: Small icons row below CTA (Compra Segura, Garantia 30 dias, Frete Gratis conditional)
- **Product Page Section Order**: Gallery > Name+Price > Kit selector > CTA > Trust badges > Benefits > Tabs > Reviews > FAQ > Related products
- **Desktop Layout**: Two-column at 1024px+ (gallery left, purchase area sticky right); below: full-width sections
- **Cart - Mini Cart**: Slide-in drawer from right, full-height; shows items, qty controls, remove, free shipping bar, coupon input, totals, "Finalizar Compra" button
- **Cart - Add Confirmation**: Toast at top (auto-fades 3s) + mini cart opens after 300ms + cart badge pulses
- **Cart - Coupon**: Collapsible "Tem cupom?" link, validates against Yampi API, shows applied discount
- **Cart - Free Shipping Bar**: Progress bar in mini cart; top banner on ALL pages when cart>0; threshold R$200 via env var
- **Cart - Empty State**: Drawer with illustration + "Seu carrinho esta vazio" + "Ver Produtos" link
- **Cart - Full Page**: Both mini cart drawer AND /carrinho page with larger display, recommended products, full coupon
- **Checkout - Yampi Redirect**: Build URL client-side (no server round-trip), pass product IDs, quantities, coupon, UTMs
- **Cart - Persistence**: localStorage (CART-05)
- **Mobile - Sticky Elements Hierarchy**: Top (free shipping bar ~36px), Header (cart badge), Bottom-right (WhatsApp float shifts up when sticky CTA appears), Bottom (sticky CTA full-width, appears after scrolling past original CTA via IntersectionObserver)
- **Mobile - Sticky CTA**: Shows selected kit price "COMPRAR * 3 Potes R$501", updates on kit change, IntersectionObserver trigger
- **Category Navigation**: Horizontal pill/chip tabs ("Todos" | categories), filters in-place (no page reload), scrollable on mobile
- **Search**: Header icon expands to input, instant dropdown (max 3-5 results), client-side against mock data
- **Catalog Page**: Dedicated /produtos page with category tabs, search bar, sorting (Mais vendidos | Menor preco | Maior preco | Mais recentes)
- **LGPD Cookie Banner**: Bottom bar with Aceitar/Rejeitar, rejecting saves 'rejected' to localStorage
- **Footer Compliance (TRUST-03)**: Full business info (Razao Social, CNPJ, Endereco, Telefone/WhatsApp, Email)
- **Legal Pages**: Migrate privacy.html and terms.html to Next.js routes /privacidade and /termos
- **WhatsApp Contextual**: Button on product page below trust badges with pre-filled product message
- **WhatsApp Float**: Pulse animation on first load, tooltip after 5s, shifts up when sticky CTA appears
- **CRO Social Counters**: Animated count-up in trust-bar via IntersectionObserver + requestAnimationFrame
- **CRO Product Badges**: Configurable badge field per product; types: "Mais Vendido" (terracotta), "Escolha #1" (gold), "Novo" (green), "Oferta" (red)
- **Yampi Dashboard Config**: Documentation tasks only (docs/yampi-config.md) for Order Bump, Upsell, Cashback, Cart Recovery

### Claude's Discretion
- Exact animation timings and easing curves
- Skeleton loading design for product grid and product page
- Scroll animation behavior (beyond existing scroll-animate pattern)
- Gallery zoom implementation details
- Touch target sizing beyond 44x44px minimum
- ProductCard layout adjustments for new badge system
- Cart drawer width and responsive behavior
- /carrinho page layout and recommended products section

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| STORE-01 | Browse product catalog with categories | Category pill tabs on /produtos, client-side filtering using existing mock data with category_id |
| STORE-02 | Search products by name | Client-side search against mock data, header search with instant dropdown |
| STORE-03 | Product page with full gallery (zoom on hover/pinch) | Carousel component with thumbnail strip, CSS transforms for zoom (no heavy library needed) |
| STORE-04 | Price De/Por with discount percentage | Existing ProductCard already has this pattern; extend to product detail page |
| STORE-05 | Kit options with progressive savings (1/3/5 potes) | SKU variants already in mock data with calculated progressive pricing |
| STORE-06 | Benefits with icons, ingredients, nutritional table | Tabbed component with ANVISA-compliant claims, data in mock product extensions |
| STORE-07 | Curated static reviews | Static review data in mock, review card component, rating summary |
| STORE-08 | Trust badges above the fold | Badge row below CTA on product page, using existing Badge component variants |
| CART-01 | Add products/kits to cart | CartContext addItem action with SKU-based cart items |
| CART-02 | Mini cart flyout | Slide-in drawer component with overlay, triggered by cart icon click |
| CART-03 | Cart badge with item count in header | CartContext itemCount exposed to header, badge with pulse animation |
| CART-04 | Toast notification on add to cart | Toast component with auto-fade (3s) + drawer auto-open (300ms delay) |
| CART-05 | Cart persists in localStorage | useEffect sync to localStorage on cart state change, hydration on mount |
| CART-06 | Redirect to Yampi Checkout with pre-populated cart | Build Yampi checkout URL via API or URL builder, redirect with UTMs |
| CART-07 | Coupon integrated with Yampi API | BFF proxy route for coupon validation, UI in mini cart and /carrinho |
| CART-08 | Free shipping progress bar | Cart total vs threshold (R$200 env var), progress bar in drawer + top banner |
| MOB-01 | Sticky CTA after scrolling past original CTA | IntersectionObserver on original CTA, fixed bar with kit price |
| MOB-02 | Free shipping bar fixed at top | Slim bar component conditionally rendered when cart > 0 items |
| MOB-03 | WhatsApp floating button fixed bottom-right | Extend existing whatsapp-float.tsx with tooltip + position shift |
| MOB-04 | Mini cart badge fixed in header | Already exists in header; connect to CartContext for live count |
| MOB-05 | All touch targets minimum 44x44px | CSS enforcement with min-w-[44px] min-h-[44px] on interactive elements |
| MOB-06 | LCP < 2.5s on 4G, FID < 100ms | next/image priority loading, skeleton placeholders, code splitting |
| CRO-01 | Animated social counters | IntersectionObserver + requestAnimationFrame count-up, extend trust-bar.tsx |
| CRO-02 | Product badges (Mais Vendido, Escolha #1, etc.) | Badge field in mock data, colored ribbon on ProductCard |
| TRUST-01 | LGPD cookie banner | Client component with localStorage persistence, bottom bar UI |
| TRUST-02 | Privacy policy and terms pages | Static Next.js pages at /privacidade and /termos, migrated content |
| TRUST-03 | Footer business info (razao social, CNPJ, etc.) | Extend footer.tsx with compliance info block |
| TRUST-04 | ANVISA IN 28/2018 compliant claims | Curated claim text in product data with mandatory disclaimer |
| WHATS-01 | Floating WhatsApp with pre-filled message | Extend existing component with pulse, tooltip, dynamic positioning |
| WHATS-02 | Contextual WhatsApp on product page | Button below trust badges with product name in wa.me message |
| YAMPI-01 | Order Bump in Yampi dashboard | Documentation task: docs/yampi-config.md |
| YAMPI-02 | Upsell 1-click in Yampi dashboard | Documentation task: docs/yampi-config.md |
| YAMPI-03 | Cashback in Yampi dashboard | Documentation task: docs/yampi-config.md |
| YAMPI-04 | Cart recovery data capture | Documentation task: docs/yampi-config.md |
| UX-01 | Skeleton loading (shimmer) on grids and product page | Existing Skeleton component + shimmer keyframe; create page-specific skeleton layouts |
| UX-02 | Scroll animations respecting prefers-reduced-motion | Existing ScrollAnimate component and CSS classes already handle this |
</phase_requirements>

## Standard Stack

### Core (already installed)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 15.5.12 | Framework (App Router, Turbopack) | Already in use, chosen for stability over 16.x |
| React | 19.1.0 | UI library | Already in use |
| Tailwind CSS | v4 | Styling with CSS custom properties | Already in use via @tailwindcss/postcss |
| TypeScript | ^5 | Type safety | Already in use |
| class-variance-authority | ^0.7.1 | Component variants (Badge, Button) | Already in use |
| clsx + tailwind-merge | 2.1.1 / 3.5.0 | Class name composition (cn utility) | Already in use |
| lucide-react | ^0.577.0 | Icon library | Already in use |

### No New Dependencies Required

The entire Phase 2 can be built with zero new npm packages. Here is the rationale:

| Need | Solution | Why No External Package |
|------|----------|------------------------|
| Image carousel | Custom with CSS scroll-snap + useState | 10-20 lines of code; external carousel libs add 30-80KB |
| Zoom on hover | CSS transform: scale() on mouse position | No JS library needed for lens-style zoom |
| Pinch zoom (mobile) | CSS touch-action: pinch-zoom + native browser zoom | Or simple transform with touch events (< 50 lines) |
| Cart state | React Context + useReducer | Standard React pattern, no Zustand/Redux needed for this complexity |
| localStorage persistence | Direct localStorage API in useEffect | 10 lines of code |
| Toast notifications | Custom component with setTimeout | No toast library needed for single use case |
| Cookie consent banner | Custom component with localStorage | No CMP library needed for accept/reject only |
| Animated counters | requestAnimationFrame + IntersectionObserver | Already have ScrollAnimate pattern |
| Tabs component | useState toggle with conditional rendering | 20 lines |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Custom carousel | react-image-gallery (1.3M weekly) | Adds ~50KB; our gallery is simple (3-5 images, thumbnails), custom is lighter |
| React Context | Zustand (~4KB) | Zustand is simpler API but adds dependency for a single context use case |
| Custom toast | sonner or react-hot-toast | Overkill for single "added to cart" toast; custom is < 30 lines |

**Installation:**
```bash
# No new packages needed. Current package.json covers everything.
cd store && npm install
```

## Architecture Patterns

### Recommended Project Structure
```
store/src/
  app/
    page.tsx                      # Homepage (existing, add "Ver todos" link)
    layout.tsx                    # Root layout (existing, wrap with CartProvider)
    produtos/
      page.tsx                    # Catalog page (STORE-01, STORE-02)
    produto/
      [slug]/
        page.tsx                  # Product detail page (STORE-03 through STORE-08)
    carrinho/
      page.tsx                    # Full cart page (CART-02 variant)
    privacidade/
      page.tsx                    # Privacy policy (TRUST-02)
    termos/
      page.tsx                    # Terms of use (TRUST-02)
    api/
      yampi/
        products/
          route.ts                # (existing)
          [id]/route.ts           # (existing)
        categories/
          route.ts                # (existing)
        coupon/
          validate/
            route.ts              # NEW: POST, validates coupon via Yampi API (CART-07)
        checkout/
          route.ts                # NEW: POST, creates cart + returns checkout_direct_url (CART-06)
  components/
    layout/
      header.tsx                  # (extend: search dropdown, cart badge from context)
      footer.tsx                  # (extend: business info block)
    product/
      product-card.tsx            # (extend: CRO badges, cart integration)
      product-grid.tsx            # (extend: category tabs, sorting)
      product-gallery.tsx         # NEW: carousel + thumbnails + zoom (STORE-03)
      kit-selector.tsx            # NEW: 3-card kit picker (STORE-05)
      product-benefits.tsx        # NEW: icon grid + tabs (STORE-06)
      product-reviews.tsx         # NEW: rating summary + review cards (STORE-07)
      trust-badges.tsx            # NEW: inline trust icons (STORE-08)
      related-products.tsx        # NEW: carousel of 4 related products
    cart/
      cart-provider.tsx           # NEW: CartContext + useReducer + localStorage
      cart-drawer.tsx             # NEW: slide-in mini cart (CART-02)
      cart-item.tsx               # NEW: item row with qty controls
      cart-totals.tsx             # NEW: subtotal/discount/shipping/total
      cart-coupon.tsx             # NEW: collapsible coupon input (CART-07)
      free-shipping-bar.tsx       # NEW: progress bar (CART-08)
      cart-toast.tsx              # NEW: "Adicionado!" toast (CART-04)
      checkout-redirect.tsx       # NEW: builds Yampi URL + redirects (CART-06)
    sections/
      trust-bar.tsx               # (extend: animated counters CRO-01)
      whatsapp-float.tsx          # (extend: tooltip, position shift)
      cookie-banner.tsx           # NEW: LGPD banner (TRUST-01)
      sticky-cta.tsx              # NEW: fixed bottom CTA (MOB-01)
    ui/
      badge.tsx                   # (extend: new CRO variants)
      tabs.tsx                    # NEW: reusable tab component
      toast.tsx                   # NEW: generic toast component
  lib/
    yampi/
      types.ts                    # (extend: coupon types, checkout types)
      mock-data.ts                # (extend: product benefits, reviews, badges, tab content)
      client.ts                   # (extend: coupon validation, checkout URL methods)
      index.ts                    # (extend: new exports)
    cart/
      types.ts                    # NEW: CartItem, CartState, CartAction types
      utils.ts                    # NEW: formatters, threshold calc, Yampi URL builder
    utils.ts                      # (existing: cn, formatBRL)
  data/
    reviews.ts                    # NEW: static curated reviews per product
    product-details.ts            # NEW: benefits, ingredients, tabs, FAQ per product
```

### Pattern 1: CartContext with useReducer + localStorage

**What:** Centralized cart state management using React Context with useReducer for predictable state transitions and localStorage for persistence.
**When to use:** Any component that reads or writes cart state (header badge, mini cart, product page CTA, sticky CTA, free shipping bar, cart page).

```typescript
// store/src/components/cart/cart-provider.tsx
'use client'

import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react'

interface CartItem {
  productId: number
  skuId: number
  name: string
  slug: string
  image: string
  quantity: number
  kitSize: 1 | 3 | 5
  priceSale: number      // "De" price per unit
  priceDiscount: number  // "Por" price per unit (total for kit)
}

interface CartState {
  items: CartItem[]
  couponCode: string | null
  couponDiscount: number // absolute value in BRL
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { skuId: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { skuId: number; quantity: number } }
  | { type: 'APPLY_COUPON'; payload: { code: string; discount: number } }
  | { type: 'REMOVE_COUPON' }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; payload: CartState }

const CART_STORAGE_KEY = 'ge-naturais-cart'
const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
  itemCount: number
  subtotal: number
  total: number
} | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.skuId === action.payload.skuId)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.skuId === action.payload.skuId
              ? { ...i, quantity: i.quantity + action.payload.quantity }
              : i
          ),
        }
      }
      return { ...state, items: [...state.items, action.payload] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.skuId !== action.payload.skuId) }
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(i =>
          i.skuId === action.payload.skuId ? { ...i, quantity: action.payload.quantity } : i
        ),
      }
    case 'APPLY_COUPON':
      return { ...state, couponCode: action.payload.code, couponDiscount: action.payload.discount }
    case 'REMOVE_COUPON':
      return { ...state, couponCode: null, couponDiscount: 0 }
    case 'CLEAR_CART':
      return { items: [], couponCode: null, couponDiscount: 0 }
    case 'HYDRATE':
      return action.payload
    default:
      return state
  }
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
```

**Key implementation notes:**
- CartProvider must wrap `{children}` in layout.tsx (it's a Client Component, children remain Server Components)
- Hydrate from localStorage in a useEffect (avoid SSR mismatch)
- Save to localStorage in a separate useEffect that watches state changes
- Use `suppressHydrationWarning` on elements that differ between server/client (like cart count)

### Pattern 2: Product Detail Page (Server Component with Client Islands)

**What:** Product detail page as a Server Component that fetches data, with Client Component islands for interactive parts.
**When to use:** The /produto/[slug]/page.tsx route.

```typescript
// store/src/app/produto/[slug]/page.tsx
import { getProduct, getProducts } from '@/lib/yampi'
import { notFound } from 'next/navigation'
import { ProductGallery } from '@/components/product/product-gallery'
import { KitSelector } from '@/components/product/kit-selector'
import { ProductBenefits } from '@/components/product/product-benefits'
import { ProductReviews } from '@/components/product/product-reviews'
// ... other imports

export async function generateStaticParams() {
  const products = await getProducts()
  return products.data.map(p => ({ slug: p.slug }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const result = await getProduct(slug)
  if (!result) notFound()
  const product = result.data
  // Render server-side shell, client islands for interactive elements
}
```

**Key notes:**
- `params` is a Promise in Next.js 15 (must `await`)
- generateStaticParams pre-renders all 10 product pages at build time
- Client Components: ProductGallery, KitSelector, AddToCart button, StickyCtaBar, WhatsAppContextual
- Server Components: Product info text, SEO metadata, benefits data, review data

### Pattern 3: Yampi Checkout Redirect

**What:** Build checkout URL and redirect to Yampi.
**When to use:** When user clicks "Finalizar Compra" in cart.

The CONTEXT.md says "Build Yampi checkout URL client-side (no server round-trip)". Research reveals Yampi's checkout flow works via:
1. POST cart items to Yampi's public cart API endpoint
2. Receive `checkout_direct_url` in response
3. Append UTM parameters and redirect

For a headless store, use a BFF API route to avoid exposing Yampi credentials:

```typescript
// store/src/app/api/yampi/checkout/route.ts
// POST { items: [{sku_id, quantity}], coupon?: string }
// Returns { checkout_url: string }

// The BFF route calls Yampi's API to create the cart and get checkout URL
// Then the client does: window.location.href = checkoutUrl + utmParams
```

**Fallback approach (if Yampi API cart creation is unavailable):**
Build a direct checkout URL in format:
```
https://{alias}.checkout.yampi.com.br/cart?
  items[0][sku_id]={skuId}&items[0][quantity]={qty}
  &items[1][sku_id]={skuId}&items[1][quantity]={qty}
  &coupon={code}
  &utm_source={...}&utm_campaign={...}
```

**Important:** The exact URL format must be validated against the live Yampi dashboard for the ge-natural alias once real credentials are configured. For development with mocks, redirect to a placeholder `/checkout-success` page.

### Pattern 4: IntersectionObserver for Sticky CTA

**What:** Show/hide sticky CTA bar based on original CTA visibility.
**When to use:** Product detail page mobile experience.

```typescript
// Simplified pattern - existing scroll-animate.tsx provides the foundation
'use client'
import { useEffect, useRef, useState } from 'react'

export function useStickyCtaTrigger() {
  const originalCtaRef = useRef<HTMLButtonElement>(null)
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    const el = originalCtaRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { originalCtaRef, showSticky }
}
```

### Anti-Patterns to Avoid

- **Lifting cart state to URL/searchParams:** Cart state belongs in Context + localStorage, not URL. URL-based cart breaks on page navigation and exposes cart contents.
- **Server-side cart state:** No need for server-rendered cart. Cart is purely client-side with localStorage. Server Components should not try to read cart state.
- **Fetching product data client-side on product pages:** Use Server Components for product data fetching. The page is a Server Component; only interactive islands are Client Components.
- **Installing a carousel/slider library:** With 3-5 images, CSS scroll-snap + a few lines of state management is lighter and more maintainable than any carousel library.
- **Creating separate mobile/desktop components:** Use responsive Tailwind classes, not duplicate component trees. The only exception is truly different layouts (like the two-column desktop product page vs single-column mobile).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| BRL currency formatting | String manipulation | `Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'})` via existing `formatBRL()` | Already exists in utils.ts, handles all edge cases |
| Class name composition | String concatenation | `cn()` utility (clsx + tailwind-merge) | Already exists, handles Tailwind class conflicts |
| Scroll-triggered animations | Manual IntersectionObserver boilerplate | Existing `<ScrollAnimate>` component | Already built in Phase 1, reuse it |
| Component variants | Conditional class strings | CVA (class-variance-authority) | Already used in Badge, Button; extend pattern for new variants |
| Image optimization | Manual srcset/sizes | `next/image` with `fill` + `sizes` prop | Already used in ProductCard, handles WebP, lazy loading, blur placeholder |
| Rate limiting for BFF | Custom rate limiter | Existing `rateLimiter` (token bucket) | Already built in Phase 1 |
| Response caching | Custom TTL cache | Existing `TTLCache` singleton | Already built in Phase 1 |
| Route params typing | Manual type assertion | Next.js 15 pattern: `params: Promise<{ slug: string }>` | Framework convention, avoids runtime errors |

**Key insight:** Phase 1 built a solid utility layer. Phase 2 should extend, not replace. Every new component should check if there is an existing utility, component, or pattern to reuse.

## Common Pitfalls

### Pitfall 1: SSR/Client Hydration Mismatch with Cart State
**What goes wrong:** Cart badge shows "0" on server, "3" on client after localStorage hydration. React throws hydration mismatch warning.
**Why it happens:** localStorage is not available during SSR. The server renders the initial state (empty cart), while the client hydrates with localStorage data.
**How to avoid:**
- Use `suppressHydrationWarning` on the cart count badge element
- Or render cart count only after mount using `useEffect` + `useState(false)` mounted guard
- CartProvider should start with empty state, then HYDRATE in useEffect
**Warning signs:** Console warning "Text content does not match server-rendered HTML"

### Pitfall 2: Tailwind CSS v4 @layer base Specificity
**What goes wrong:** Global element styles override Tailwind utility classes. For example, setting `h1 { color: green-900 }` outside `@layer base` makes `text-white` on a hero heading not work.
**Why it happens:** In Tailwind v4, utilities have lower specificity than non-layer styles.
**How to avoid:** ALL global element styles MUST be in `@layer base {}` blocks in globals.css. This is already enforced in the codebase but must be maintained.
**Warning signs:** Utility classes not applying; CSS inspector shows style being overridden by element selector.

### Pitfall 3: Next.js 15 Async Params
**What goes wrong:** Build fails or runtime error accessing `params.slug` directly.
**Why it happens:** In Next.js 15, `params` is a Promise. Synchronous access still works but is deprecated and will break in future versions.
**How to avoid:** Always `const { slug } = await params` at the top of page components.
**Warning signs:** TypeScript error about Promise type, deprecation warning in console.

### Pitfall 4: Cart Drawer Body Scroll Lock
**What goes wrong:** Background page scrolls when user scrolls inside the cart drawer on mobile.
**Why it happens:** Touch events propagate to the body when drawer content reaches its scroll boundary.
**How to avoid:** Set `document.body.style.overflow = 'hidden'` when drawer opens, restore on close. The existing mobile menu in header.tsx already handles the backdrop overlay pattern but does not lock body scroll.
**Warning signs:** Page scrolls behind the drawer on mobile Safari.

### Pitfall 5: Free Shipping Bar Causing Layout Shift
**What goes wrong:** Top free shipping bar appears/disappears as cart changes, causing CLS (Cumulative Layout Shift).
**Why it happens:** Bar takes up space in the flow when cart has items, removes it when empty.
**How to avoid:** Reserve space for the bar (min-height or fixed positioning) or use CSS transitions for smooth appearance. Keep the bar absolutely/fixed positioned so it doesn't shift page content.
**Warning signs:** CLS score increases, content jumps when adding first item to cart.

### Pitfall 6: Stale localStorage Cart Data
**What goes wrong:** Cart references product/SKU IDs that no longer exist after product data updates.
**Why it happens:** Cart stores IDs + snapshot data. If products change (price update, removed), cart shows stale info.
**How to avoid:** Store minimal data in cart (skuId, quantity, kitSize). Derive display data (name, price, image) from current product data at render time. Or accept stale data for v1 since we use mocks.
**Warning signs:** Cart shows wrong prices or missing images after mock data changes.

### Pitfall 7: WhatsApp and Sticky CTA Z-Index Wars
**What goes wrong:** Fixed elements overlap each other on mobile, especially WhatsApp float + sticky CTA + free shipping bar.
**Why it happens:** Multiple fixed/sticky positioned elements without coordinated z-index and bottom offsets.
**How to avoid:** Define explicit z-index scale: header=50, free-shipping-bar=40, sticky-cta=45, cart-drawer=60, whatsapp=35. When sticky CTA appears, shift WhatsApp button up by CTA height.
**Warning signs:** Elements overlapping, tap targets unreachable.

## Code Examples

### Verified: Product Gallery with CSS scroll-snap
```typescript
// Pattern for mobile-friendly carousel without external library
// Uses CSS scroll-snap for smooth native-feel swiping
'use client'
import { useState, useRef } from 'react'
import Image from 'next/image'

interface GalleryProps {
  images: { url: string; alt: string }[]
}

export function ProductGallery({ images }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToIndex = (index: number) => {
    setActiveIndex(index)
    scrollRef.current?.children[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    })
  }

  return (
    <div>
      {/* Main image carousel */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
        onScroll={(e) => {
          const el = e.currentTarget
          const index = Math.round(el.scrollLeft / el.clientWidth)
          setActiveIndex(index)
        }}
      >
        {images.map((img, i) => (
          <div key={i} className="snap-center shrink-0 w-full aspect-square relative">
            <Image src={img.url} alt={img.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        ))}
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-none">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
              i === activeIndex ? 'border-green-600' : 'border-transparent'
            }`}
          >
            <Image src={img.url} alt="" width={64} height={64} className="object-cover w-full h-full" />
          </button>
        ))}
      </div>
    </div>
  )
}
```

### Verified: Animated Counter with requestAnimationFrame
```typescript
// Pattern for CRO-01 social counters
// Source: standard requestAnimationFrame counter pattern
'use client'
import { useEffect, useRef, useState } from 'react'

function useCountUp(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          const start = performance.now()
          const animate = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            // Ease-out curve
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * target))
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
          observer.unobserve(el)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, started])

  return { count, ref }
}
```

### Verified: Toast Notification
```typescript
// Simple toast for CART-04 "Adicionado ao carrinho!"
'use client'
import { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  visible: boolean
  onClose: () => void
  duration?: number
}

export function Toast({ message, visible, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [visible, duration, onClose])

  if (!visible) return null

  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] px-6 py-3 bg-green-700 text-white rounded-[--radius-md] shadow-lg animate-[fadeInUp_0.3s_ease-out]"
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  )
}
```

### Verified: Yampi Coupon Validation BFF Route
```typescript
// store/src/app/api/yampi/coupon/validate/route.ts
// Pattern for CART-07 coupon validation via BFF
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const { code } = await request.json()

  if (!code || typeof code !== 'string') {
    return NextResponse.json({ error: 'Coupon code required' }, { status: 400 })
  }

  // For mock mode, accept known test coupons
  if (process.env.YAMPI_USE_MOCKS !== 'false') {
    const testCoupons: Record<string, { discount: number; type: 'percentage' | 'fixed' }> = {
      'BEMVINDO10': { discount: 10, type: 'percentage' },
      'FRETE50': { discount: 50, type: 'fixed' },
    }
    const coupon = testCoupons[code.toUpperCase()]
    if (coupon) {
      return NextResponse.json({ valid: true, ...coupon })
    }
    return NextResponse.json({ valid: false, error: 'Cupom invalido' })
  }

  // Real Yampi API: GET /v2/{alias}/promotions/coupons?search={code}
  // Then validate coupon rules (active, date range, usage limit)
  // Return: { valid: boolean, discount: number, type: string }
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `params.slug` (sync) | `await params` (async Promise) | Next.js 15 | Must await params in all page components |
| `useRouter().query` (Pages Router) | `useSearchParams()` or server `params` | Next.js 13+ App Router | All routes use App Router patterns |
| Tailwind v3 config in tailwind.config.js | Tailwind v4 with @theme in CSS | Tailwind v4 (2024) | Colors, fonts, breakpoints defined in globals.css @theme block |
| `getStaticProps` / `getServerSideProps` | Direct async in Server Components | Next.js 13+ | fetch data directly in page.tsx component body |
| External state management (Redux) | React Context + useReducer | React 18+ patterns | Built-in, no extra deps for simple state |

**Deprecated/outdated:**
- `getStaticProps`, `getServerSideProps`, `getStaticPaths`: Use Server Components + `generateStaticParams` instead
- Tailwind v3 config file: Project uses v4 CSS-based configuration
- `pages/` directory routing: Project uses `app/` directory (App Router)

## Open Questions

1. **Yampi Checkout URL Exact Format for Headless Store**
   - What we know: Yampi's Shopify integration uses `POST /v2/public/shopify/cart` to create a cart and receive `checkout_direct_url`. The API has coupon, order bump, upsell, and cashback endpoints.
   - What's unclear: The exact endpoint for a non-Shopify custom store (loja virtual propria). The `public/shopify/cart` endpoint is Shopify-specific. There may be a generic `/v2/{alias}/cart` or similar endpoint.
   - Recommendation: For development, build the BFF route structure but use a mock that returns a placeholder checkout URL. When real Yampi credentials are configured (alias: ge-natural), test the actual API to discover the correct endpoint. The Yampi dashboard for the store likely generates checkout links that reveal the URL pattern. Document findings in docs/yampi-config.md.

2. **ANVISA Notification Numbers for Products**
   - What we know: STATE.md notes "ANVISA notification numbers needed for products before building product pages"
   - What's unclear: Whether the owner has these numbers ready
   - Recommendation: Build product pages with placeholder notification fields in mock data. Add notification number display to product detail page but allow it to be empty. This is a content dependency, not a code dependency.

3. **Real Yampi API Credentials**
   - What we know: .env.example has YAMPI_MERCHANT_ALIAS, YAMPI_USER_TOKEN, YAMPI_USER_SECRET_KEY. Alias is "ge-natural".
   - What's unclear: Whether credentials are available for testing
   - Recommendation: Build everything with YAMPI_USE_MOCKS=true. All mock data is already in place with 10 products, 3 categories, 3 SKU variants. Add mock coupon data and mock checkout URL. The switch to real API is a configuration change, not a code change, thanks to the existing mock/real toggle pattern.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Playwright ^1.58.2 (e2e) + node:test (unit) |
| Config file | `store/playwright.config.ts` + `store/tests/` |
| Quick run command | `cd store && npx playwright test --grep @smoke` |
| Full suite command | `cd store && npx playwright test` |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| STORE-01 | Browse catalog with categories | e2e | `npx playwright test tests/catalog.spec.ts -x` | No - Wave 0 |
| STORE-02 | Search products by name | e2e | `npx playwright test tests/search.spec.ts -x` | No - Wave 0 |
| STORE-03 | Product gallery with zoom | e2e | `npx playwright test tests/product-page.spec.ts --grep gallery -x` | No - Wave 0 |
| STORE-04 | Price De/Por display | e2e | `npx playwright test tests/product-page.spec.ts --grep pricing -x` | No - Wave 0 |
| STORE-05 | Kit selector 1/3/5 | e2e | `npx playwright test tests/product-page.spec.ts --grep kit -x` | No - Wave 0 |
| STORE-06 | Benefits + tabs | e2e | `npx playwright test tests/product-page.spec.ts --grep benefits -x` | No - Wave 0 |
| STORE-07 | Reviews display | e2e | `npx playwright test tests/product-page.spec.ts --grep reviews -x` | No - Wave 0 |
| STORE-08 | Trust badges | e2e | `npx playwright test tests/product-page.spec.ts --grep badges -x` | No - Wave 0 |
| CART-01 | Add to cart | e2e | `npx playwright test tests/cart.spec.ts --grep add -x` | No - Wave 0 |
| CART-02 | Mini cart drawer | e2e | `npx playwright test tests/cart.spec.ts --grep drawer -x` | No - Wave 0 |
| CART-03 | Cart badge count | e2e | `npx playwright test tests/cart.spec.ts --grep badge -x` | No - Wave 0 |
| CART-04 | Toast notification | e2e | `npx playwright test tests/cart.spec.ts --grep toast -x` | No - Wave 0 |
| CART-05 | Cart persistence | e2e | `npx playwright test tests/cart.spec.ts --grep persistence -x` | No - Wave 0 |
| CART-06 | Yampi checkout redirect | e2e | `npx playwright test tests/checkout.spec.ts -x` | No - Wave 0 |
| CART-07 | Coupon validation | e2e | `npx playwright test tests/cart.spec.ts --grep coupon -x` | No - Wave 0 |
| CART-08 | Free shipping bar | e2e | `npx playwright test tests/cart.spec.ts --grep shipping -x` | No - Wave 0 |
| MOB-01 | Sticky CTA | e2e (mobile viewport) | `npx playwright test tests/mobile.spec.ts --grep sticky -x` | No - Wave 0 |
| MOB-05 | Touch targets 44px | e2e | `npx playwright test tests/mobile.spec.ts --grep touch -x` | No - Wave 0 |
| MOB-06 | LCP < 2.5s | manual | Lighthouse CLI | manual-only |
| TRUST-01 | Cookie banner | e2e | `npx playwright test tests/compliance.spec.ts --grep cookie -x` | No - Wave 0 |
| TRUST-03 | Footer business info | e2e | `npx playwright test tests/compliance.spec.ts --grep footer -x` | No - Wave 0 |
| CART unit | CartReducer logic | unit | `cd store && npx tsx --test tests/cart-reducer.test.ts` | No - Wave 0 |

### Sampling Rate
- **Per task commit:** `cd store && npx playwright test --grep @smoke`
- **Per wave merge:** `cd store && npx playwright test`
- **Phase gate:** Full suite green before /gsd:verify-work

### Wave 0 Gaps
- [ ] `store/tests/catalog.spec.ts` -- covers STORE-01, STORE-02
- [ ] `store/tests/product-page.spec.ts` -- covers STORE-03 through STORE-08
- [ ] `store/tests/cart.spec.ts` -- covers CART-01 through CART-05, CART-07, CART-08
- [ ] `store/tests/checkout.spec.ts` -- covers CART-06
- [ ] `store/tests/mobile.spec.ts` -- covers MOB-01, MOB-05
- [ ] `store/tests/compliance.spec.ts` -- covers TRUST-01, TRUST-03
- [ ] `store/tests/cart-reducer.test.ts` -- unit tests for cart reducer logic

## Sources

### Primary (HIGH confidence)
- Existing codebase: store/src/ -- all components, types, SDK, patterns directly inspected
- Yampi API docs at docs.yampi.com.br/llms.txt -- endpoint listing for coupon, order bump, upsell, cashback, cart management
- Next.js 15 docs (nextjs.org/docs) -- dynamic routes, async params, Server Components, generateStaticParams

### Secondary (MEDIUM confidence)
- [Yampi Shopify integration](https://github.com/magepow/yampi-checkout-brazil) -- reveals checkout flow (POST to API -> receive checkout_direct_url -> redirect with UTMs)
- [Yampi help center](https://help.yampi.com.br/pt-BR/articles/6185095-tipos-de-carrinho-loja-virtual) -- cart types, skip cart page option, checkout redirect behavior
- [Vercel KB: React Context in Next.js](https://vercel.com/kb/guide/react-context-state-management-nextjs) -- Context as Client Component pattern
- [react-image-gallery](https://www.npmjs.com/package/react-image-gallery) -- evaluated as alternative, decided custom is lighter

### Tertiary (LOW confidence)
- Yampi headless checkout exact URL format for non-Shopify stores -- could not find definitive documentation, needs validation with live credentials
- [Yampi API Postman collection](https://www.postman.com/yampi-api/yampi-api/overview) -- listed but not accessed, may contain additional endpoint details

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - all libraries already installed and verified in codebase
- Architecture: HIGH - patterns follow established Next.js 15 + React 19 conventions, extend existing Phase 1 code
- Cart implementation: HIGH - React Context + useReducer + localStorage is well-documented standard pattern
- Yampi checkout integration: MEDIUM - general flow understood (API call -> get URL -> redirect), but exact headless endpoint needs live validation
- Pitfalls: HIGH - verified against actual codebase patterns (Tailwind v4 @layer issue, Next.js 15 async params, SSR hydration)
- Test strategy: HIGH - Playwright already configured, test patterns from Phase 1 exist

**Research date:** 2026-03-15
**Valid until:** 2026-04-15 (stable stack, no fast-moving dependencies)
