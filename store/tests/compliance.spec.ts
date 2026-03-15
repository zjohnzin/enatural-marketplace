import { test, expect } from '@playwright/test';

test.describe('Compliance (TRUST-01, TRUST-03)', () => {
  test.describe('LGPD cookie banner', () => {
    test.fixme('LGPD cookie banner', { tag: '@smoke' }, async ({ page }) => {
      // TRUST-01: checks banner visible on first visit,
      // Aceitar/Rejeitar buttons present,
      // banner disappears on click
    });
  });

  test.describe('Footer business info', () => {
    test.fixme('footer business info', { tag: '@smoke' }, async ({ page }) => {
      // TRUST-03: checks CNPJ, Razao Social, Endereco
      // are visible in footer section
    });
  });
});
