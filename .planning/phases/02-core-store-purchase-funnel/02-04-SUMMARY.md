---
phase: 02-core-store-purchase-funnel
plan: 04
subsystem: ui, compliance, docs
tags: [sticky-cta, whatsapp, lgpd, cookie-banner, legal-pages, yampi-config, mobile-ux]

# Dependency graph
requires:
  - phase: 02-03
    provides: Cart system UI (drawer, badge, toast, cart page)
provides:
  - Sticky CTA bar for product page on mobile
  - LGPD cookie consent banner
  - Enhanced WhatsApp float with tooltip and dynamic positioning
  - WhatsApp contextual button on product page
  - Privacy policy page (/privacidade)
  - Terms of use page (/termos)
  - Footer business compliance info (Decreto 7.962/2013)
  - Yampi dashboard configuration guide (Order Bump, Upsell, Cashback, Cart Recovery)
  - Mobile touch target enforcement (44px minimum on touch devices)
  - Z-index hierarchy documentation
affects: [03-tracking-analytics, 04-optimization]

# Tech tracking
tech-stack:
  added: []
  patterns: [IntersectionObserver for sticky CTA, custom events for cross-component positioning, ProductPurchaseArea client wrapper for state lifting]

key-files:
  created:
    - store/src/components/sections/sticky-cta.tsx
    - store/src/components/sections/cookie-banner.tsx
    - store/src/components/product/product-purchase-area.tsx
    - store/src/app/privacidade/page.tsx
    - store/src/app/termos/page.tsx
    - docs/yampi-config.md
  modified:
    - store/src/components/sections/whatsapp-float.tsx
    - store/src/components/product/kit-selector.tsx
    - store/src/app/produto/[slug]/page.tsx
    - store/src/app/globals.css
    - store/src/app/layout.tsx
    - store/src/app/page.tsx
    - store/src/components/layout/footer.tsx

key-decisions:
  - "ProductPurchaseArea client wrapper lifts kit selection state for sticky CTA (avoids context provider overhead)"
  - "WhatsApp float moved from homepage-only to layout.tsx for global availability"
  - "Custom events (sticky-cta-visible/hidden) for cross-component positioning between StickyCta and WhatsAppFloat"
  - "Cookie banner uses localStorage key ge-naturais-consent with accepted/rejected + ISO date"
  - "Touch target minimum enforced via @media (pointer: coarse) in @layer base to avoid affecting desktop"

patterns-established:
  - "Custom events for cross-component coordination (sticky-cta-visible/hidden)"
  - "Client wrapper pattern: ProductPurchaseArea wraps KitSelector + StickyCta for state sharing"
  - "Z-index hierarchy: whatsapp(35) < free-shipping(40) < sticky-cta(45) < header/cookie(50) < cart-overlay(55) < cart-drawer(60) < toast(70)"

requirements-completed: [MOB-01, MOB-02, MOB-03, MOB-05, MOB-06, WHATS-01, WHATS-02, TRUST-01, TRUST-02, TRUST-03, YAMPI-01, YAMPI-02, YAMPI-03, YAMPI-04, UX-02]

# Metrics
duration: 8min
completed: 2026-03-15
---

# Phase 2 Plan 4: Mobile UX, Compliance & Yampi Config Summary

**Sticky CTA with IntersectionObserver, LGPD cookie banner, WhatsApp float with pulse/tooltip/dynamic positioning, legal pages, footer compliance, and Yampi dashboard documentation**

## Performance

- **Duration:** 8 min
- **Started:** 2026-03-15T22:59:38Z
- **Completed:** 2026-03-15T23:08:02Z
- **Tasks:** 2 of 2 auto tasks (Task 3 is checkpoint:human-verify)
- **Files modified:** 13

## Accomplishments

- Sticky CTA bar appears on mobile after scrolling past original CTA, dynamically shows selected kit price
- WhatsApp float enhanced with 3-cycle pulse animation, 5-second tooltip, and automatic shift when sticky CTA visible
- LGPD cookie banner with Aceitar/Rejeitar, localStorage persistence, and link to /privacidade
- Legal pages (/privacidade, /termos) migrated from legacy with brand design system
- Footer updated with business compliance block (Decreto 7.962/2013) and corrected legal page links
- Yampi dashboard configuration guide covering Order Bump, Upsell, Cashback, Cart Recovery, and .env setup
- Mobile touch targets enforced at 44px minimum on touch devices

## Task Commits

Each task was committed atomically:

1. **Task 1: Sticky CTA, WhatsApp float, cookie banner, mobile UX** - `acc63af` (feat)
2. **Task 2: Legal pages, footer compliance, Yampi docs** - `6f17e47` (feat)

## Files Created/Modified

- `store/src/components/sections/sticky-cta.tsx` - Fixed bottom CTA bar using IntersectionObserver on product page
- `store/src/components/sections/cookie-banner.tsx` - LGPD cookie consent banner with localStorage
- `store/src/components/sections/whatsapp-float.tsx` - Enhanced with pulse, tooltip, dynamic positioning via custom events
- `store/src/components/product/product-purchase-area.tsx` - Client wrapper lifting KitSelector state to StickyCta
- `store/src/components/product/kit-selector.tsx` - Extended with onKitChange and externalBuyTrigger props
- `store/src/app/produto/[slug]/page.tsx` - Integrated ProductPurchaseArea and WhatsApp contextual button
- `store/src/app/globals.css` - Touch targets, z-index hierarchy docs
- `store/src/app/layout.tsx` - Added WhatsAppFloat and CookieBanner globally
- `store/src/app/page.tsx` - Removed duplicate WhatsAppFloat (now in layout)
- `store/src/app/privacidade/page.tsx` - Privacy policy page
- `store/src/app/termos/page.tsx` - Terms of use page
- `store/src/components/layout/footer.tsx` - Business info block, legal links
- `docs/yampi-config.md` - Yampi dashboard configuration guide

## Decisions Made

- **ProductPurchaseArea wrapper**: Used a lightweight client wrapper instead of React Context for lifting kit selection state. This avoids provider nesting overhead while keeping the Server Component structure of the product page.
- **Custom events for positioning**: StickyCta dispatches `sticky-cta-visible`/`sticky-cta-hidden` events. WhatsAppFloat listens and adjusts bottom position. Simple, decoupled communication without shared state.
- **WhatsApp float globalized**: Moved from homepage-only to layout.tsx so it appears on all pages.
- **Touch targets via @media (pointer: coarse)**: Only enforces 44px minimum on actual touch devices, leaving desktop unaffected.
- **Cookie banner same behavior as legacy Sprint 2**: Rejeitar saves 'rejected' to localStorage and closes banner (does not block functionality).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Removed duplicate WhatsApp float from page.tsx**
- **Found during:** Task 1
- **Issue:** WhatsApp float was imported in page.tsx (homepage). Adding it to layout.tsx (global) would cause double rendering.
- **Fix:** Removed import and usage from store/src/app/page.tsx
- **Files modified:** store/src/app/page.tsx
- **Verification:** Build passes, single WhatsApp button rendered
- **Committed in:** acc63af (Task 1 commit)

---

**Total deviations:** 1 auto-fixed (1 blocking)
**Impact on plan:** Necessary to prevent duplicate WhatsApp buttons. No scope creep.

## Issues Encountered

None.

## Next Phase Readiness

- Phase 2 auto tasks complete (Plans 01-04)
- Task 3 (checkpoint:human-verify) awaits user verification of the complete purchase funnel
- After verification: Phase 2 Plan 5 (if exists) or Phase 3 begins

---
*Phase: 02-core-store-purchase-funnel*
*Completed: 2026-03-15*
