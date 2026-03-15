---
phase: 01-foundation-yampi-sdk
plan: 02
subsystem: ui
tags: [tailwind-v4, shadcn-ui, next-font, dm-serif-display, intersection-observer, responsive-design, product-card]

# Dependency graph
requires:
  - phase: 01-foundation-yampi-sdk/01-01
    provides: "Yampi SDK typed client, BFF proxy endpoints, mock product data"
provides:
  - "Tailwind v4 design system with brand tokens (greens, earth tones, terracotta, cream)"
  - "DM Serif Display + Outfit font configuration via next/font"
  - "shadcn/ui primitives customized to brand identity (Button, Card, Badge, Skeleton)"
  - "Responsive Header with brand logo image, search, navigation, mobile slide-out menu"
  - "Responsive Footer with brand identity, trust seals, payment methods"
  - "ProductCard component with hover effects, staggered animations, quick-add overlay"
  - "ProductGrid with IntersectionObserver staggered entrance animations"
  - "ScrollAnimate reusable component for scroll-triggered animations"
  - "12-section homepage: TopBar, Header, HeroCarousel, TrustBar, PurchasePath, ProductGrid, Testimonials, HowItWorks, Newsletter, FAQ, Footer, WhatsAppFloat"
  - "Full responsive layout at 375px, 640px, 768px, 1024px, 1280px breakpoints"
affects: [02-catalog-product-pages, 03-cart-checkout, 04-tracking-conversion]

# Tech tracking
tech-stack:
  added: [tailwindcss-v4, shadcn-ui, class-variance-authority, clsx, tailwind-merge, next-font]
  patterns: [css-first-theme-tokens, server-component-data-fetching, intersection-observer-scroll-animations, card-hover-lift-pattern]

key-files:
  created:
    - store/src/components/ui/scroll-animate.tsx
    - store/src/components/sections/hero-carousel.tsx
    - store/src/components/sections/trust-bar.tsx
    - store/src/components/sections/purchase-path.tsx
    - store/src/components/sections/testimonials.tsx
    - store/src/components/sections/how-it-works.tsx
    - store/src/components/sections/newsletter.tsx
    - store/src/components/sections/faq-section.tsx
    - store/src/components/sections/top-bar.tsx
    - store/src/components/sections/whatsapp-float.tsx
    - store/public/images/ge-naturais-logo.webp
    - store/public/images/ge-naturais-logo-white.webp
  modified:
    - store/src/app/globals.css
    - store/src/app/layout.tsx
    - store/src/app/page.tsx
    - store/src/components/layout/header.tsx
    - store/src/components/layout/footer.tsx
    - store/src/components/product/product-card.tsx
    - store/src/components/product/product-grid.tsx
    - store/src/components/ui/card.tsx
    - store/src/components/ui/badge.tsx
    - store/src/components/ui/button.tsx

key-decisions:
  - "ScrollAnimate component uses IntersectionObserver (not CSS animation-timeline) for broad browser support"
  - "Staggered card animations use per-element IntersectionObserver with setTimeout delay instead of CSS stagger"
  - "Header scroll detection via scroll event listener with passive: true for performance"
  - "Brand logo served as webp from store/public/images/ (copied from root img/ directory)"
  - "Product card hover: scale-110 image zoom + gradient overlay + quick-add-to-cart button reveal"
  - "All section headers use consistent pattern: terracotta kicker + serif heading + muted description + divider"
  - "Hamburger icon animated with CSS transforms on 3 spans instead of icon swap"

patterns-established:
  - "Section header pattern: uppercase tracking-wider kicker in terracotta, font-display heading with tracking-tight, muted description, decorative divider"
  - "Card interaction pattern: card-hover-lift class providing translateY(-6px) + premium shadow on hover"
  - "Scroll animation pattern: ScrollAnimate wrapper component with configurable animation type, delay, duration"
  - "Staggered grid pattern: IntersectionObserver per-item with index * 100ms delay for cascade entrance"
  - "Price display pattern: crossed-out 'De' price, bold green 'Por' price, terracotta OFF percentage, PIX discount badge"

requirements-completed: [FOUND-03, FOUND-04]

# Metrics
duration: 9min
completed: 2026-03-15
---

# Phase 01 Plan 02: Design System + Product Display Summary

**Tailwind v4 design system with DM Serif Display typography, 12-section rich homepage, IntersectionObserver scroll animations, brand logo identity, and ProductCard/Grid rendering Yampi SDK mock data across all breakpoints**

## Performance

- **Duration:** 9 min
- **Started:** 2026-03-15T07:01:30Z
- **Completed:** 2026-03-15T07:10:58Z
- **Tasks:** 3 (2 prior + 1 checkpoint continuation with design refinements)
- **Files modified:** 17

## Accomplishments

- Tailwind v4 design system with all brand tokens (@theme directive) rendering DM Serif Display and Outfit fonts via next/font
- 12-section rich homepage (TopBar, Header, HeroCarousel, TrustBar, PurchasePath, ProductGrid, Testimonials, HowItWorks, Newsletter, FAQ, Footer, WhatsAppFloat)
- Brand logo images integrated into Header and Footer (replacing plain text)
- ScrollAnimate reusable component providing scroll-triggered fade-up, fade-in, slide-left, slide-right, and scale animations
- Staggered product card entrance animations via IntersectionObserver with 100ms cascade delay
- Card hover micro-interactions: lift effect, premium shadow transition, image zoom, gradient overlay, quick-add button reveal
- Premium Portuguese copywriting across all sections using PAS/AIDA frameworks
- Responsive layout verified at all breakpoints (375px through 1280px) with no overflow

## Task Commits

Each task was committed atomically:

1. **Task 1: Configure Tailwind v4 theme, fonts, shadcn/ui, and build layout primitives** - `22fc008` (feat)
2. **Task 2: Build ProductCard and ProductGrid components rendering SDK data on homepage** - `2f8def1` (feat)
   - Additional enrichment commits: `c582302` (AI-generated product images), `8a55211` (12-section rich homepage redesign)
3. **Task 3: Visual verification checkpoint - design refinements** - `7814d58` (feat)

## Files Created/Modified

- `store/src/app/globals.css` - Tailwind v4 @theme with brand tokens, scroll animation CSS classes, card-hover-lift, section-divider
- `store/src/app/layout.tsx` - Root layout with DM Serif Display + Outfit via next/font, lang=pt-BR
- `store/src/app/page.tsx` - Homepage server component with 12 sections and direct SDK data fetch
- `store/src/components/ui/scroll-animate.tsx` - Reusable IntersectionObserver scroll animation wrapper
- `store/src/components/ui/card.tsx` - Brand-customized Card with green shadows and hover lift
- `store/src/components/ui/badge.tsx` - Badge variants: organic, sale, bestseller, category, outline
- `store/src/components/ui/button.tsx` - Button variants: default (green), secondary, terracotta, outline, ghost, link
- `store/src/components/layout/header.tsx` - Sticky header with logo image, search, nav, animated hamburger, scroll detection
- `store/src/components/layout/footer.tsx` - Footer with logo image, link columns, security seals, payment methods
- `store/src/components/product/product-card.tsx` - Product card with image zoom, hover overlay, quick-add, pricing display
- `store/src/components/product/product-grid.tsx` - Responsive grid with staggered IntersectionObserver animations
- `store/src/components/sections/hero-carousel.tsx` - 3-slide carousel with gradient overlays, benefit checkmarks, auto-advance
- `store/src/components/sections/trust-bar.tsx` - 4 trust items with scroll animation and hover lift
- `store/src/components/sections/purchase-path.tsx` - 3 shortcut cards + 8 filter pills with scroll animation
- `store/src/components/sections/testimonials.tsx` - 4 testimonials with product tags, location, verified badge
- `store/src/components/sections/how-it-works.tsx` - 3-step process with connecting line and hover effects
- `store/src/components/sections/newsletter.tsx` - Newsletter with social proof avatars and consent form
- `store/src/components/sections/faq-section.tsx` - 6-item accordion with animated toggle indicator
- `store/src/components/sections/top-bar.tsx` - Promotional top bar with trust signals
- `store/src/components/sections/whatsapp-float.tsx` - WhatsApp floating button with pulse animation
- `store/public/images/ge-naturais-logo.webp` - Standard brand logo image
- `store/public/images/ge-naturais-logo-white.webp` - White logo for dark backgrounds

## Decisions Made

- Used IntersectionObserver for scroll animations instead of CSS animation-timeline (better browser support)
- Brand logo images copied from root `img/` to `store/public/images/` for Next.js static serving
- Animated hamburger icon uses 3-span CSS transform approach instead of icon swap for smoother transition
- Product card quick-add overlay uses opacity + translateY for reveal on hover, avoids layout shift
- Section headers follow consistent pattern: terracotta uppercase kicker, serif heading, muted description, leaf divider
- All testimonials include specific product names and Brazilian city/state for authenticity
- FAQ expanded to 6 items including ANVISA question (important for supplements niche)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed TypeScript type error in ScrollAnimate component**
- **Found during:** Task 3 (Design refinements)
- **Issue:** Generic `as` prop with dynamic element types caused TypeScript assignment error between HTMLDivElement and HTMLLIElement ref types
- **Fix:** Simplified component to always render a `<div>` wrapper, removing the problematic `as` prop
- **Files modified:** store/src/components/ui/scroll-animate.tsx
- **Verification:** `npm run build` passes with zero TypeScript errors
- **Committed in:** 7814d58 (Task 3 commit)

---

**Total deviations:** 1 auto-fixed (1 bug)
**Impact on plan:** Minor type fix, no scope creep. Component API simplified without functionality loss.

## Issues Encountered

- Checkpoint feedback required significant improvements across 5 areas (fonts, brand logo, animations, copy, design). All addressed in a single iteration with build verification passing.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Design system foundation complete with all brand tokens, typography, and responsive breakpoints
- Component library established with premium hover/animation patterns
- ProductCard and ProductGrid ready for real Yampi API data (currently using mock data)
- Homepage shell with 12 sections provides solid foundation for Phase 2 (catalog, product pages)
- ScrollAnimate component reusable for any future section additions

## Self-Check: PASSED

- All 16 key files verified as existing on disk
- All 5 commits verified in git history (22fc008, 2f8def1, c582302, 8a55211, 7814d58)
- `npm run build` passes with zero errors
- No missing items detected

---
*Phase: 01-foundation-yampi-sdk*
*Completed: 2026-03-15*
