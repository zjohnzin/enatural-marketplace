import { test, expect } from '@playwright/test';

test.describe('Product Page (STORE-03 through STORE-08)', () => {
  test.describe('Gallery', () => {
    test.fixme('gallery renders carousel with thumbnails', { tag: '@smoke' }, async ({ page }) => {
      // STORE-03: navigates to /produto/maca-peruana, checks main image
      // and thumbnail strip render correctly
    });
  });

  test.describe('Pricing', () => {
    test.fixme('pricing shows De/Por with discount', { tag: '@smoke' }, async ({ page }) => {
      // STORE-04: checks crossed-out original price (De) and
      // discounted price (Por) are visible on product page
    });
  });

  test.describe('Kit selector', () => {
    test.fixme('kit selector shows 1/3/5 options with 3 pre-selected', { tag: '@smoke' }, async ({ page }) => {
      // STORE-05: checks 3 kit cards (1-pote, 3-potes, 5-potes),
      // "Mais Vendido" badge on 3-potes, 3-potes is pre-selected
    });
  });

  test.describe('Benefits', () => {
    test.fixme('benefits icon grid and tabs render', { tag: '@smoke' }, async ({ page }) => {
      // STORE-06: checks benefit icons visible, tabs switchable
      // (Ingredientes, Modo de Uso, Tabela Nutricional)
    });
  });

  test.describe('Reviews', () => {
    test.fixme('reviews section with rating summary', { tag: '@smoke' }, async ({ page }) => {
      // STORE-07: checks star rating, review cards with name/city/text
    });
  });

  test.describe('Trust badges', () => {
    test.fixme('trust badges below CTA', { tag: '@smoke' }, async ({ page }) => {
      // STORE-08: checks Compra Segura, Garantia 30 dias badges
      // are visible below the main CTA button
    });
  });
});
