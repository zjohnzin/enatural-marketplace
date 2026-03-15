---
phase: 1
slug: foundation-yampi-sdk
status: planned
nyquist_compliant: true
wave_0_complete: false
wave_0_plan: 01-00-PLAN.md
created: 2026-03-14
updated: 2026-03-14
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Playwright (already in project: `playwright.cro.config.cjs`) + tsx for unit tests |
| **Config file** | `store/playwright.config.ts` (created by Wave 0: 01-00-PLAN.md) |
| **Quick run command** | `npx playwright test --project=chromium --grep "@smoke"` |
| **Full suite command** | `npx playwright test` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx playwright test --project=chromium --grep "@smoke"`
- **After every plan wave:** Run `npx playwright test`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-00-01 | 00 | 0 | ALL | infra | `cd store && npx playwright test --list` | Created by task | pending |
| 01-00-02 | 00 | 0 | ALL | infra | `cd store && npx tsx tests/yampi-sdk.test.ts` | Created by task | pending |
| 01-01-01 | 01 | 1 | FOUND-02 | unit | `cd store && npx tsc --noEmit` | N/A (type check) | pending |
| 01-01-02 | 01 | 1 | FOUND-02 | unit | `cd store && npx tsc --noEmit && npx tsx tests/yampi-sdk.test.ts` | W0 | pending |
| 01-01-03 | 01 | 1 | FOUND-01 | integration | `cd store && npm run build && npx playwright test tests/bff-cache.spec.ts --list` | W0 | pending |
| 01-02-01 | 02 | 2 | FOUND-03 | e2e | `cd store && npm run build && npx playwright test tests/design-system.spec.ts --list` | W0 | pending |
| 01-02-02 | 02 | 2 | FOUND-04 | e2e | `cd store && npm run build && npx playwright test tests/responsive.spec.ts --list` | W0 | pending |

*Status: pending / green / red / flaky*

---

## Wave 0 Requirements (01-00-PLAN.md)

- [ ] `store/playwright.config.ts` — Playwright config for store subfolder
- [ ] `store/tests/bff-cache.spec.ts` — BFF caching + rate limit test skeletons
- [ ] `store/tests/yampi-sdk.test.ts` — SDK typed response test skeletons
- [ ] `store/tests/design-system.spec.ts` — Visual regression test skeletons for brand tokens
- [ ] `store/tests/responsive.spec.ts` — Breakpoint layout test skeletons
- [ ] Framework install: `cd store && npm install -D @playwright/test tsx && npx playwright install chromium`

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Visual brand fidelity | FOUND-03 | Subjective aesthetic match to current site | Compare screenshots side-by-side with current `index.html` at each breakpoint |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references (01-00-PLAN.md created)
- [x] No watch-mode flags
- [x] Feedback latency < 30s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** planned (pending Wave 0 execution)
