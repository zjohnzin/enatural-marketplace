import { test, expect } from '@playwright/test';

test.describe('Catalog (STORE-01, STORE-02)', () => {
  test.describe('Browse catalog', () => {
    test.fixme('browse catalog with category tabs', { tag: '@smoke' }, async ({ page }) => {
      // STORE-01: navigates to /produtos, checks category pills render,
      // clicks a category, verifies grid filters to show only that category
    });
  });

  test.describe('Search', () => {
    test.fixme('search products by name', { tag: '@smoke' }, async ({ page }) => {
      // STORE-02: clicks search icon in header, types product name,
      // checks dropdown appears with matching results
    });
  });
});
