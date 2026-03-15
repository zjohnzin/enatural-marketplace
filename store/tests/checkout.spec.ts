import { test, expect } from '@playwright/test';

test.describe('Checkout (CART-06)', () => {
  test.describe('Yampi redirect', () => {
    test.fixme('checkout redirects to Yampi', { tag: '@smoke' }, async ({ page }) => {
      // CART-06: clicks Finalizar Compra button in cart,
      // verifies redirect URL contains Yampi checkout domain
      // or navigation attempt to external checkout
    });
  });
});
