---
phase: 02
slug: core-store-purchase-funnel
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-15
---

# Phase 02 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Playwright ^1.58.2 (e2e) + node:test (unit) |
| **Config file** | `store/playwright.config.ts` + `store/tests/` |
| **Quick run command** | `cd store && npx playwright test --grep @smoke` |
| **Full suite command** | `cd store && npx playwright test` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `cd store && npx playwright test --grep @smoke`
- **After every plan wave:** Run `cd store && npx playwright test`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | STORE-01 | e2e | `npx playwright test tests/catalog.spec.ts -x` | ❌ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | STORE-02 | e2e | `npx playwright test tests/search.spec.ts -x` | ❌ W0 | ⬜ pending |
| 02-01-03 | 01 | 1 | STORE-03 | e2e | `npx playwright test tests/product-page.spec.ts --grep gallery -x` | ❌ W0 | ⬜ pending |
| 02-01-04 | 01 | 1 | STORE-04 | e2e | `npx playwright test tests/product-page.spec.ts --grep pricing -x` | ❌ W0 | ⬜ pending |
| 02-01-05 | 01 | 1 | STORE-05 | e2e | `npx playwright test tests/product-page.spec.ts --grep kit -x` | ❌ W0 | ⬜ pending |
| 02-01-06 | 01 | 1 | STORE-06 | e2e | `npx playwright test tests/product-page.spec.ts --grep benefits -x` | ❌ W0 | ⬜ pending |
| 02-01-07 | 01 | 1 | STORE-07 | e2e | `npx playwright test tests/product-page.spec.ts --grep reviews -x` | ❌ W0 | ⬜ pending |
| 02-01-08 | 01 | 1 | STORE-08 | e2e | `npx playwright test tests/product-page.spec.ts --grep badges -x` | ❌ W0 | ⬜ pending |
| 02-02-01 | 02 | 1 | CART-01 | e2e | `npx playwright test tests/cart.spec.ts --grep add -x` | ❌ W0 | ⬜ pending |
| 02-02-02 | 02 | 1 | CART-02 | e2e | `npx playwright test tests/cart.spec.ts --grep drawer -x` | ❌ W0 | ⬜ pending |
| 02-02-03 | 02 | 1 | CART-03 | e2e | `npx playwright test tests/cart.spec.ts --grep badge -x` | ❌ W0 | ⬜ pending |
| 02-02-04 | 02 | 1 | CART-04 | e2e | `npx playwright test tests/cart.spec.ts --grep toast -x` | ❌ W0 | ⬜ pending |
| 02-02-05 | 02 | 1 | CART-05 | e2e | `npx playwright test tests/cart.spec.ts --grep persistence -x` | ❌ W0 | ⬜ pending |
| 02-02-06 | 02 | 2 | CART-06 | e2e | `npx playwright test tests/checkout.spec.ts -x` | ❌ W0 | ⬜ pending |
| 02-02-07 | 02 | 2 | CART-07 | e2e | `npx playwright test tests/cart.spec.ts --grep coupon -x` | ❌ W0 | ⬜ pending |
| 02-02-08 | 02 | 2 | CART-08 | e2e | `npx playwright test tests/cart.spec.ts --grep shipping -x` | ❌ W0 | ⬜ pending |
| 02-03-01 | 03 | 2 | MOB-01 | e2e (mobile) | `npx playwright test tests/mobile.spec.ts --grep sticky -x` | ❌ W0 | ⬜ pending |
| 02-03-02 | 03 | 2 | MOB-05 | e2e (mobile) | `npx playwright test tests/mobile.spec.ts --grep touch -x` | ❌ W0 | ⬜ pending |
| 02-03-03 | 03 | 2 | MOB-06 | manual | Lighthouse CLI | manual-only | ⬜ pending |
| 02-03-04 | 03 | 2 | TRUST-01 | e2e | `npx playwright test tests/compliance.spec.ts --grep cookie -x` | ❌ W0 | ⬜ pending |
| 02-03-05 | 03 | 2 | TRUST-03 | e2e | `npx playwright test tests/compliance.spec.ts --grep footer -x` | ❌ W0 | ⬜ pending |
| 02-unit-01 | 02 | 1 | CART unit | unit | `cd store && npx tsx --test tests/cart-reducer.test.ts` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `store/tests/catalog.spec.ts` -- stubs for STORE-01, STORE-02
- [ ] `store/tests/product-page.spec.ts` -- stubs for STORE-03 through STORE-08
- [ ] `store/tests/cart.spec.ts` -- stubs for CART-01 through CART-05, CART-07, CART-08
- [ ] `store/tests/checkout.spec.ts` -- stubs for CART-06
- [ ] `store/tests/mobile.spec.ts` -- stubs for MOB-01, MOB-05
- [ ] `store/tests/compliance.spec.ts` -- stubs for TRUST-01, TRUST-03
- [ ] `store/tests/cart-reducer.test.ts` -- unit test stubs for cart reducer logic

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| LCP < 2.5s on 4G | MOB-06 | Performance metrics need real browser throttling | Run Lighthouse CI with `--throttling.cpuSlowdownMultiplier=4` on product page |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
