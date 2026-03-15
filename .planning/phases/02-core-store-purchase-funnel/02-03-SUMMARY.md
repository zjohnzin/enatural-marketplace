---
phase: 02-core-store-purchase-funnel
plan: 03
subsystem: ui, api
tags: [react, cart, drawer, coupon, checkout, yampi, bff, nextjs]

# Dependency graph
requires:
  - phase: 02-core-store-purchase-funnel/02-02
    provides: "Cart context, reducer, utils, CartProvider in layout, header with cart badge"
provides:
  - "Mini cart drawer (slide-in from right) with full edit capability"
  - "Cart item row with quantity controls and remove"
  - "Cart totals with subtotal, coupon discount, shipping, total"
  - "Collapsible coupon input with API validation (mock + real)"
  - "Free shipping progress bar (drawer + banner variants)"
  - "Toast notification on add to cart with auto-open drawer"
  - "Checkout redirect hook (Yampi URL builder, mock + real)"
  - "Full /carrinho page with two-column layout and recommended products"
  - "BFF route for coupon validation (mock coupons BEMVINDO10, FRETE50)"
  - "BFF route for checkout URL generation"
affects: [02-04, 02-05, checkout, payments]

# Tech tracking
tech-stack:
  added: []
  patterns: [slide-in drawer with body scroll lock, toast notification with auto-dismiss, BFF proxy for coupon validation, checkout redirect hook]

key-files:
  created:
    - store/src/components/cart/cart-drawer.tsx
    - store/src/components/cart/cart-item.tsx
    - store/src/components/cart/cart-totals.tsx
    - store/src/components/cart/cart-coupon.tsx
    - store/src/components/cart/free-shipping-bar.tsx
    - store/src/components/cart/cart-toast.tsx
    - store/src/components/cart/checkout-redirect.tsx
    - store/src/app/carrinho/page.tsx
    - store/src/app/carrinho/layout.tsx
    - store/src/app/api/yampi/coupon/validate/route.ts
    - store/src/app/api/yampi/checkout/route.ts
  modified:
    - store/src/components/layout/header.tsx

key-decisions:
  - "CartBadge converted from Link to button to open drawer instead of navigating to /carrinho"
  - "Toast + drawer auto-open triggered by watching itemCount changes in Header (skip initial hydration)"
  - "Coupon validation returns discount amount and type (percentage/fixed), client calculates absolute value"
  - "Cart page layout.tsx for metadata since page.tsx is client component"
  - "Recommended products shuffled randomly excluding items already in cart"

patterns-established:
  - "Slide-in drawer pattern: fixed right panel with overlay, body scroll lock, Escape key close"
  - "Toast notification: fixed top-center, auto-dismiss 3s, opacity transition"
  - "Coupon flow: collapsible input -> POST BFF route -> dispatch APPLY_COUPON with calculated amount"
  - "Checkout redirect: useCheckoutRedirect hook with mock/real mode detection"

requirements-completed: [CART-02, CART-04, CART-05, CART-06, CART-07, CART-08, MOB-02]

# Metrics
duration: 7min
completed: 2026-03-15
---

# Phase 2 Plan 3: Cart System UI Summary

**Complete cart UI with mini drawer, coupon validation, free shipping progress bar, toast notifications, /carrinho page, and Yampi checkout redirect BFF routes**

## Performance

- **Duration:** 7 min
- **Started:** 2026-03-15T22:48:37Z
- **Completed:** 2026-03-15T22:55:39Z
- **Tasks:** 2
- **Files modified:** 12

## Accomplishments
- Mini cart drawer slides in from right with items list, quantity controls, coupon, free shipping bar, totals, and checkout button
- Toast notification appears on add to cart; drawer auto-opens after 300ms delay
- Free shipping bar shows in drawer (full progress bar) and as fixed top banner when cart has items
- Coupon "BEMVINDO10" validates as 10% off, "FRETE50" validates as R$50 fixed discount
- /carrinho page has two-column desktop layout (items + summary sidebar) with recommended products
- Empty cart shows friendly illustration with "Ver Produtos" link in both drawer and page
- BFF routes for coupon validation and checkout with mock mode support

## Task Commits

Each task was committed atomically:

1. **Task 1: Build mini cart drawer, cart item, totals, coupon, free shipping bar, toast, and checkout redirect components** - `5886d9d` (feat)
2. **Task 2: Build full cart page, BFF API routes for coupon and checkout** - `6b74dd2` (feat)

## Files Created/Modified
- `store/src/components/cart/cart-drawer.tsx` - Slide-in mini cart drawer with overlay, body scroll lock, empty state
- `store/src/components/cart/cart-item.tsx` - Cart item row with image, name, kit label, quantity controls, remove
- `store/src/components/cart/cart-totals.tsx` - Subtotal, coupon discount, shipping status, total display
- `store/src/components/cart/cart-coupon.tsx` - Collapsible coupon input with API validation, applied state
- `store/src/components/cart/free-shipping-bar.tsx` - Progress bar (drawer variant) + fixed top banner (banner variant)
- `store/src/components/cart/cart-toast.tsx` - Fixed top-center notification, auto-dismiss 3s
- `store/src/components/cart/checkout-redirect.tsx` - useCheckoutRedirect hook for Yampi URL with UTM support
- `store/src/app/carrinho/page.tsx` - Full cart page with two-column layout, recommended products
- `store/src/app/carrinho/layout.tsx` - Metadata: "Carrinho | Ge Naturais"
- `store/src/app/api/yampi/coupon/validate/route.ts` - BFF coupon validation (mock + real Yampi)
- `store/src/app/api/yampi/checkout/route.ts` - BFF checkout URL generation (mock + real Yampi)
- `store/src/components/layout/header.tsx` - Wired cart drawer, toast, free shipping banner, CartBadge opens drawer

## Decisions Made
- CartBadge converted from Link to button: clicking cart icon now opens the mini drawer instead of navigating to /carrinho page, reducing friction for quick cart edits
- Toast + auto-open drawer driven by itemCount changes: Header watches useCart itemCount with a ref to skip initial hydration, triggering toast immediately and drawer after 300ms
- Coupon discount calculation on client side: API returns percentage or fixed amount, client calculates absolute BRL value based on current subtotal
- Separate layout.tsx for metadata: Since the cart page is a client component, metadata is defined in a server layout component
- Recommended products use random shuffle: Products not already in cart are shuffled and 4 are displayed

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness
- Cart system UI complete: drawer, page, toast, coupon, shipping bar, checkout redirect
- Ready for Plan 02-04 (Conversion Rate Optimization) which can add urgency timers, upsells, etc.
- Yampi checkout redirect works in mock mode; will need real API credentials for production

## Self-Check: PASSED

All 12 files verified present. Both task commits (5886d9d, 6b74dd2) confirmed in git log. Build passes.

---
*Phase: 02-core-store-purchase-funnel*
*Completed: 2026-03-15*
