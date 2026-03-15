---
phase: 1
slug: foundation-yampi-sdk
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-14
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Playwright (already in project: `playwright.cro.config.cjs`) + tsx for unit tests |
| **Config file** | `store/playwright.config.ts` (create in Wave 0) |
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
| 01-01-01 | 01 | 1 | FOUND-01 | integration | `npx playwright test tests/bff-cache.spec.ts` | ❌ W0 | ⬜ pending |
| 01-01-02 | 01 | 1 | FOUND-02 | unit | `npx tsx tests/yampi-sdk.test.ts` | ❌ W0 | ⬜ pending |
| 01-02-01 | 02 | 1 | FOUND-03 | e2e | `npx playwright test tests/design-system.spec.ts` | ❌ W0 | ⬜ pending |
| 01-02-02 | 02 | 1 | FOUND-04 | e2e | `npx playwright test tests/responsive.spec.ts` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `store/playwright.config.ts` — Playwright config for store subfolder
- [ ] `store/tests/bff-cache.spec.ts` — BFF caching + rate limit tests
- [ ] `store/tests/yampi-sdk.test.ts` — SDK typed response tests
- [ ] `store/tests/design-system.spec.ts` — Visual regression for brand tokens
- [ ] `store/tests/responsive.spec.ts` — Breakpoint layout tests
- [ ] Framework install: `cd store && npm install -D playwright @playwright/test tsx`

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Visual brand fidelity | FOUND-03 | Subjective aesthetic match to current site | Compare screenshots side-by-side with current `index.html` at each breakpoint |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
