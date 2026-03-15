---
phase: 02-core-store-purchase-funnel
plan: 01
subsystem: cart, data
tags: [react-context, useReducer, localStorage, cart, product-data, reviews, badges, ANVISA]

requires:
  - phase: 01-foundation-yampi-sdk
    provides: "Next.js 15 project, Yampi typed SDK with mock data, design system, layout"
provides:
  - "CartProvider with useReducer + localStorage persistence"
  - "useCart() hook exposing state, dispatch, itemCount, subtotal, total, isHydrated"
  - "Cart types (CartItem, CartState, CartAction) with kit pricing"
  - "Cart reducer with 7 actions (ADD, REMOVE, UPDATE_QTY, COUPON, CLEAR, HYDRATE)"
  - "Cart utility functions (subtotal, itemCount, freeShipping, checkoutUrl)"
  - "ProductDetails data (benefits, ingredients, modo de uso, tabela nutricional, FAQ, disclaimer) for 10 products"
  - "Curated reviews (3-5 per product) with Brazilian names/cities"
  - "ProductBadge type and badge assignments on mock products"
affects: [02-02, 02-03, 02-04]

tech-stack:
  added: []
  patterns: [react-context-with-useReducer, localStorage-cart-persistence, tdd-unit-tests]

key-files:
  created:
    - store/src/lib/cart/types.ts
    - store/src/lib/cart/reducer.ts
    - store/src/lib/cart/utils.ts
    - store/src/components/cart/cart-provider.tsx
    - store/src/data/product-details.ts
    - store/src/data/reviews.ts
    - store/tests/cart-reducer.test.ts
  modified:
    - store/src/lib/yampi/types.ts
    - store/src/lib/yampi/mock-data.ts
    - store/src/app/layout.tsx

key-decisions:
  - "Used manual string building for Yampi checkout URL instead of URLSearchParams to preserve literal brackets in PHP-style array notation"
  - "FREE_SHIPPING_THRESHOLD reads from env var NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD with default 200"
  - "Badge distribution: 3 mais-vendido, 2 escolha-1, 1 novo, 1 oferta, 3 null for realistic variety"
  - "CLEAR_CART returns spread of initialCartState (new object) for proper immutability"

patterns-established:
  - "CartProvider wraps entire app in layout.tsx; children remain Server Components"
  - "Cart hydration: empty state on SSR, HYDRATE from localStorage in useEffect, isHydrated flag"
  - "suppressHydrationWarning on html element for cart count SSR mismatch"
  - "Product detail data keyed by productId in a Record map with getProductDetails() accessor"
  - "Reviews keyed by productId with getProductReviews() accessor"

requirements-completed: [CART-05, STORE-04, STORE-05, STORE-06, STORE-07, CRO-02, TRUST-04, UX-02]

duration: 10min
completed: 2026-03-15
---

# Phase 02 Plan 01: Cart Foundation + Extended Product Data Summary

**Cart state management with Context + Reducer + localStorage persistence, plus rich product detail data (benefits, ingredients, reviews, badges, FAQs) for all 10 products**

## Performance

- **Duration:** 10 min
- **Started:** 2026-03-15T22:16:44Z
- **Completed:** 2026-03-15T22:27:17Z
- **Tasks:** 2
- **Files modified:** 10

## Accomplishments
- Cart reducer with full test coverage (24 unit tests passing) handling 7 action types including quantity-to-zero auto-removal
- CartProvider wired into layout.tsx with localStorage persistence, hydration flag, and memoized derived values (itemCount, subtotal, total)
- Rich product detail data for all 10 products: 4-6 benefits with Lucide icons, ingredients, modo de uso, tabela nutricional, 3-4 FAQs, ANVISA IN 28/2018 compliant disclaimer
- Curated reviews (3-5 per product) with realistic Brazilian names, cities, ratings, and testimonial text
- CRO badge system (ProductBadge type) with distribution across mock products

## Task Commits

Each task was committed atomically:

1. **Task 1: Cart types, reducer, and utility functions** (TDD)
   - `3c50e7d` test(02-01): add failing tests for cart reducer and utility functions
   - `9ff5471` feat(02-01): implement cart types, reducer, and utility functions
2. **Task 2: CartProvider, product details, reviews, badges, layout wiring** - `d1289b4` (feat)

## Files Created/Modified

- `store/src/lib/cart/types.ts` - CartItem, CartState, CartAction type definitions
- `store/src/lib/cart/reducer.ts` - cartReducer with 7 action cases + initialCartState
- `store/src/lib/cart/utils.ts` - calculateSubtotal, calculateItemCount, freeShippingRemaining, buildYampiCheckoutUrl
- `store/src/components/cart/cart-provider.tsx` - CartProvider context component with useReducer + localStorage + useCart hook
- `store/src/data/product-details.ts` - Benefits, ingredients, modo de uso, tabela nutricional, FAQ, ANVISA disclaimer for 10 products
- `store/src/data/reviews.ts` - 3-5 curated reviews per product with Brazilian names/cities
- `store/tests/cart-reducer.test.ts` - 24 unit tests across 5 test suites
- `store/src/lib/yampi/types.ts` - Added ProductBadge type to YampiProduct interface
- `store/src/lib/yampi/mock-data.ts` - Added badge field to all 10 mock products
- `store/src/app/layout.tsx` - CartProvider wrapping children, suppressHydrationWarning

## Decisions Made

- **Checkout URL builder**: Used manual string concatenation instead of URLSearchParams to preserve literal bracket notation (`items[0][sku_id]`) required by Yampi's PHP-style parameter parsing
- **Badge distribution**: 3 products as mais-vendido (Morosil, Berberina, Tribulus), 2 as escolha-1 (Ashwagandha, Colageno), 1 novo (Seca Barriga), 1 oferta (Oleo Cartamo), 3 null -- realistic variety
- **UPDATE_QUANTITY with qty <= 0**: Auto-removes item (same as REMOVE_ITEM) for defensive programming
- **ANVISA disclaimer**: Single constant shared across all 10 products for consistency

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed URLSearchParams encoding brackets in checkout URL**
- **Found during:** Task 1 (TDD GREEN phase)
- **Issue:** URLSearchParams percent-encodes brackets (`[` -> `%5B`) which breaks Yampi's PHP-style parameter parsing
- **Fix:** Replaced URLSearchParams with manual string building to preserve literal brackets
- **Files modified:** store/src/lib/cart/utils.ts
- **Verification:** All 24 tests pass including checkout URL tests
- **Committed in:** 9ff5471

---

**Total deviations:** 1 auto-fixed (1 bug)
**Impact on plan:** Essential fix for Yampi checkout compatibility. No scope creep.

## Issues Encountered

None -- TDD caught the URLSearchParams encoding issue during GREEN phase.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Cart system is fully operational and ready for consumption by product page CTA, header badge, mini cart drawer, and checkout redirect
- Product detail data (benefits, ingredients, reviews, FAQ) is ready for the product detail page (Plan 02-02)
- Badge system is ready for ProductCard rendering (Plan 02-02)
- All 10 products have complete extended data

---
*Phase: 02-core-store-purchase-funnel*
*Completed: 2026-03-15*
