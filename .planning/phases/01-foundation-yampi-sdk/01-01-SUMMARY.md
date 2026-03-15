---
phase: 01-foundation-yampi-sdk
plan: 01
subsystem: api
tags: [nextjs, yampi, typescript, bff, caching, rate-limiting, mock-data]

requires:
  - phase: 01-foundation-yampi-sdk/01-00
    provides: Playwright config and test skeletons for FOUND-01 through FOUND-04
provides:
  - Next.js 15 project scaffold at store/ with TypeScript, Tailwind v4, ESLint
  - Typed Yampi SDK with 7 interfaces (YampiPaginatedResponse, YampiProduct, YampiSku, YampiPrice, YampiInstallment, YampiImage, YampiCategory)
  - YampiClient class wrapping Yampi REST API v2 with auth headers
  - 10 mock products across 3 categories (emagrecimento, testosterona, naturais) with De/Por pricing and kit options
  - Mock/real data switch via YAMPI_USE_MOCKS env var
  - In-memory TTL cache (Map-based, no Redis)
  - Token bucket rate limiter (25 tokens/min safety margin)
  - 3 BFF Route Handlers (products list, product detail, categories)
affects: [01-02, 02-01, 02-02]

tech-stack:
  added: [next@15.5.12, react@19.1.0, tailwindcss@4, typescript@5, eslint-config-next]
  patterns: [bff-proxy, mock-first-sdk, ttl-cache, token-bucket, async-params]

key-files:
  created:
    - store/src/lib/yampi/types.ts
    - store/src/lib/yampi/client.ts
    - store/src/lib/yampi/mock-data.ts
    - store/src/lib/yampi/index.ts
    - store/src/lib/cache.ts
    - store/src/lib/rate-limiter.ts
    - store/src/app/api/yampi/products/route.ts
    - store/src/app/api/yampi/products/[id]/route.ts
    - store/src/app/api/yampi/categories/route.ts
    - store/.env.example
    - store/vercel.json
  modified:
    - store/package.json
    - .gitignore

key-decisions:
  - "Next.js 15.5.12 chosen over 16.x for stability (16.x has breaking sync API removal)"
  - "10 mock products instead of minimum 8 for better catalog diversity"
  - "Dev server auto-selects port 3001 when 3000 is occupied (existing landing page)"
  - "Root .gitignore updated to allow .env.example files to be committed"
  - "Build uses next build without --turbopack for production reliability"

patterns-established:
  - "BFF proxy pattern: rate limit -> cache check -> SDK call -> cache set -> respond"
  - "Mock-first SDK: YAMPI_USE_MOCKS env var controls mock vs real data"
  - "Lazy client initialization: YampiClient only instantiated when mocks disabled"
  - "Next.js 15 async params: always await params in dynamic route handlers"

requirements-completed: [FOUND-01, FOUND-02]

duration: 12min
completed: 2026-03-15
---

# Phase 1 Plan 01: Yampi SDK + BFF Summary

**Typed Yampi SDK with mock-first strategy, 3 BFF Route Handlers with in-memory caching (5min products, 30min categories) and token bucket rate limiting (25/min)**

## Performance

- **Duration:** 12 min
- **Started:** 2026-03-15T05:16:38Z
- **Completed:** 2026-03-15T05:29:00Z
- **Tasks:** 3
- **Files modified:** 17

## Accomplishments
- Next.js 15 project scaffolded with React 19, Tailwind v4, TypeScript 5, and Playwright preserved from Wave 0
- 7 typed Yampi interfaces covering the complete product catalog data model (products, SKUs, prices, installments, images, categories, pagination)
- 10 realistic Brazilian nutraceutical mock products across 3 categories with De/Por pricing and progressive kit discounts (1/3/5 potes)
- 3 BFF Route Handlers serving cached, rate-limited mock data through /api/yampi/products, /api/yampi/products/[id], and /api/yampi/categories
- Build passes with zero TypeScript errors; all endpoints verified with curl returning correct YampiPaginatedResponse shapes

## Task Commits

Each task was committed atomically:

1. **Task 1: Scaffold Next.js 15 project, environment config, Yampi types** - `458014b` (feat)
2. **Task 2: Build Yampi SDK client, mock data, cache, rate limiter** - `f113184` (feat)
3. **Task 3: Implement BFF Route Handlers and verify data flow** - `962caf1` (feat)

## Files Created/Modified
- `store/package.json` - Next.js 15 project with Playwright devDeps preserved
- `store/src/lib/yampi/types.ts` - 7 TypeScript interfaces for Yampi API entities
- `store/src/lib/yampi/client.ts` - Typed YampiClient class wrapping REST API v2
- `store/src/lib/yampi/mock-data.ts` - 10 mock nutraceutical products with De/Por pricing
- `store/src/lib/yampi/index.ts` - Smart export switching mock/real via env var
- `store/src/lib/cache.ts` - In-memory TTL cache (Map-based singleton)
- `store/src/lib/rate-limiter.ts` - Token bucket rate limiter (25 tokens/min)
- `store/src/app/api/yampi/products/route.ts` - GET /api/yampi/products BFF endpoint
- `store/src/app/api/yampi/products/[id]/route.ts` - GET /api/yampi/products/:id BFF endpoint
- `store/src/app/api/yampi/categories/route.ts` - GET /api/yampi/categories BFF endpoint
- `store/.env.example` - Environment variable template
- `store/vercel.json` - Vercel subfolder deployment config
- `store/.gitignore` - Ignore patterns (env.local, .next, node_modules)

## Decisions Made
- **Next.js 15.5.12 over 16.x:** Version 16 has breaking changes (synchronous API fully removed). 15.x is battle-tested and most documented.
- **10 mock products:** Exceeded the minimum 8 products for better UI development diversity across categories.
- **Root .gitignore update:** Added `!.env.example` exception so environment templates can be committed while secrets stay ignored.
- **Production build without turbopack:** Used `next build` (not `next build --turbopack`) in package.json scripts for production reliability.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] create-next-app rejected non-empty store/ directory**
- **Found during:** Task 1 (Next.js scaffold)
- **Issue:** create-next-app refused to scaffold into existing store/ directory containing Playwright files from Wave 0
- **Fix:** Scaffolded into store-temp/, then merged files into store/ preserving existing Playwright config and tests
- **Files modified:** store/package.json (merged deps)
- **Verification:** All Playwright devDeps present in final package.json, tests run without errors
- **Committed in:** 458014b (Task 1 commit)

**2. [Rule 1 - Bug] TypeScript index signature error in YampiClient**
- **Found during:** Task 2 (SDK client)
- **Issue:** `ListCategoriesParams` interface not assignable to `Record<string, unknown>` due to missing index signature
- **Fix:** Used spread operator `{ ...params }` to create a plain object satisfying the index signature
- **Files modified:** store/src/lib/yampi/client.ts
- **Verification:** `npx tsc --noEmit` passes with zero errors
- **Committed in:** f113184 (Task 2 commit)

**3. [Rule 1 - Bug] ESLint warnings for unused imports and variables in mock data**
- **Found during:** Task 3 (build verification)
- **Issue:** `YampiPrice` import unused, `threePerUnit` and `fivePerUnit` variables assigned but never used
- **Fix:** Removed unused import and unused variables
- **Files modified:** store/src/lib/yampi/mock-data.ts
- **Verification:** `npm run build` passes with zero warnings
- **Committed in:** 962caf1 (Task 3 commit)

---

**Total deviations:** 3 auto-fixed (2 bugs, 1 blocking)
**Impact on plan:** All auto-fixes necessary for build correctness. No scope creep.

## Issues Encountered
- Port 3000 occupied by existing landing page dev server. Next.js auto-selected port 3001 for the store dev server. This is expected behavior and documented for future reference.

## User Setup Required
None - no external service configuration required. YAMPI_USE_MOCKS=true is the default.

## Next Phase Readiness
- BFF data layer complete and verified. Plan 01-02 (design system migration) can import from @/lib/yampi and render product data.
- Phase 2 (catalog UI, product pages, cart) will consume these BFF endpoints directly.
- FOUND-02 partially complete: products, SKUs, prices, images, categories implemented. Stock and shipping deferred to Phase 2 per CONTEXT.md.

## Self-Check: PASSED

All 11 created files verified present. All 3 task commits (458014b, f113184, 962caf1) verified in git log.

---
*Phase: 01-foundation-yampi-sdk*
*Completed: 2026-03-15*
