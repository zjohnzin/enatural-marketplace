const { test, expect } = require('@playwright/test');

const HOME_URL = 'http://127.0.0.1:8000/index.html?cro-test=1';

const acceptCookiesIfVisible = async (page) => {
  const cookieAccept = page.locator('#cookieAccept');
  if (await cookieAccept.isVisible().catch(() => false)) {
    await cookieAccept.click();
  }
};

test.describe('Homepage CRO', () => {
  test('Homepage CRO hero emphasizes purchase', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    await acceptCookiesIfVisible(page);

    await expect(page.locator('.hero')).toContainText('Comprar Mais Vendidos');
    await expect(page.locator('.hero')).toContainText('Ver Kits com até 25% OFF');
  });

  test('Homepage CRO filters refine products', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1400);
    await acceptCookiesIfVisible(page);

    await expect(page.locator('#purchase-path')).toContainText('Até R$50');
    await expect(page.locator('#purchase-path')).toContainText('Mais Vendidos');

    const allVisible = await page.locator('#productsGrid .product-card:visible').count();
    await page.locator('#purchase-path .filter-pill').getByText('Até R$50').click();
    await page.waitForTimeout(250);
    const filteredVisible = await page.locator('#productsGrid .product-card:visible').count();

    expect(filteredVisible).toBeGreaterThan(0);
    expect(filteredVisible).toBeLessThan(allVisible);
  });

  test('Homepage CRO section order prioritizes kits social proof and FAQ before capture', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1400);

    const order = await page.evaluate(() => {
      const ids = ['products', 'kits', 'testimonials', 'faq', 'newsletter', 'sellers', 'partner-brands', 'blog-preview'];
      return Object.fromEntries(ids.map((id) => {
        const el = document.getElementById(id);
        return [id, el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null];
      }));
    });

    expect(order.kits).toBeGreaterThan(order.products);
    expect(order.kits).toBeLessThan(order.sellers);
    expect(order.testimonials).toBeLessThan(order.newsletter);
    expect(order.faq).toBeLessThan(order.newsletter);
    expect(order['partner-brands']).toBeGreaterThan(order.newsletter);
    expect(order['blog-preview']).toBeGreaterThan(order['partner-brands']);
  });

  test('Homepage CRO copy sharpens purchase intent across key CTAs', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1400);
    await acceptCookiesIfVisible(page);

    await expect(page.locator('.hero')).toContainText('Comprar Mais Vendidos');
    await expect(page.locator('.hero')).toContainText('Ver Kits com até 25% OFF');
    await expect(page.locator('#products')).toContainText('Ver Kits que Economizam Mais');
    await expect(page.locator('#newsletter')).toContainText('Ganhe 10% OFF na próxima compra');
    await expect(page.locator('#newsletterForm button[type="submit"]')).toContainText('Receber Cupom');
  });

  test('Homepage CRO mobile quick buy bar keeps purchase actions visible', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1400);
    await acceptCookiesIfVisible(page);

    const quickBuy = page.locator('#mobileQuickBuy');
    await expect(quickBuy).toBeVisible();
    await expect(quickBuy).toContainText('Ir para Mais Vendidos');
    await expect(quickBuy).toContainText('Ver Carrinho');

    await page.locator('#productsGrid .product-card .product-card__cart-btn').first().evaluate((button) => button.click());
    await page.waitForTimeout(250);

    await expect(page.locator('#mobileQuickBuyCount')).toContainText('1');
  });
});
