import { test, expect, devices } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 } });

test.describe('Mobile UX (MOB-01, MOB-05)', () => {
  test.describe('Sticky CTA', () => {
    test.fixme('sticky CTA appears after scroll', { tag: '@smoke' }, async ({ page }) => {
      // MOB-01: scrolls past original CTA on product page,
      // checks sticky bar becomes visible at bottom of viewport
    });
  });

  test.describe('Touch targets', () => {
    test.fixme('touch targets minimum 44px', { tag: '@smoke' }, async ({ page }) => {
      // MOB-05: checks CTA button, cart icon, WhatsApp button
      // are all >= 44x44px for accessible touch targets
    });
  });
});
