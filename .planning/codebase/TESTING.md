# Testing Patterns

**Analysis Date:** 2026-03-14

## Test Framework

**Runner:**
- Playwright (browser automation testing)
- Version: `@playwright/test` ^1.58.2
- Config files:
  - `playwright.docs.config.cjs` — CRO/homepge tests
  - `playwright.cro.config.cjs` — CRO variant tests

**Assertion Library:**
- Playwright's native `expect()` API
- Soft assertions with `expect.soft()` for non-blocking failures

**Run Commands:**
```bash
# Browser validation checklist (comprehensive)
npx playwright test --config playwright.docs.config.cjs

# CRO tests only
npx playwright test --config playwright.cro.config.cjs

# Specific test file
npx playwright test docs/browser-validation.spec.js

# Watch mode (not configured)
# Note: No watch mode explicitly configured

# Coverage (not configured)
# Playwright does not generate coverage reports
```

## Test File Organization

**Location:**
- Test specs in `docs/` directory (co-located with main code)
- Test files: `docs/browser-validation.spec.js`, `docs/homepage-cro.spec.js`

**Naming:**
- Pattern: `{feature}.spec.js`
- Examples: `browser-validation.spec.js`, `homepage-cro.spec.js`

**Structure:**
```
docs/
├── browser-validation.spec.js      # Comprehensive browser validation checklist
├── homepage-cro.spec.js             # CRO/conversion optimization tests
└── plans/                           # Planning documents
```

## Test Structure

**Suite Organization:**
```typescript
const { test, expect } = require('@playwright/test');

const HOME_URL = 'http://127.0.0.1:8000/index.html';

test.describe('Feature Name', () => {
  test('specific test case', async ({ page }) => {
    // Arrange
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });

    // Act
    await page.locator('.selector').click();

    // Assert
    await expect(page.locator('.result')).toBeVisible();
  });
});
```

**Patterns:**

1. **Page Navigation:**
```javascript
await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(1400);  // Wait for animations/lazy loads
```

2. **Cookie Banner Handling (Reusable Helper):**
```javascript
const acceptCookiesIfVisible = async (page) => {
  const cookieAccept = page.locator('#cookieAccept');
  if (await cookieAccept.isVisible().catch(() => false)) {
    await cookieAccept.click();
  }
};

// Usage in test
await acceptCookiesIfVisible(page);
```

3. **DOM Querying & Assertions:**
```javascript
// Exact element locator
await expect(page.locator('.hero')).toContainText('Comprar Mais Vendidos');

// By role
await page.getByRole('button', { name: 'Sem Glúten' }).click();

// By text
await page.locator('#purchase-path .filter-pill').getByText('Até R$50').click();

// Multiple elements
const count = await page.locator('#productsGrid .product-card:visible').count();
```

4. **Soft Assertions (Non-blocking):**
```javascript
expect.soft(hasOverflow, 'Horizontal overflow detected at 375px').toBeFalsy();
expect.soft(consoleErrors, 'Console errors found...').toEqual([]);
// Test continues even if soft assertion fails
```

5. **Viewport Changes:**
```javascript
// Mobile testing
await page.setViewportSize({ width: 375, height: 812 });
await page.waitForTimeout(120);

// Desktop testing
await page.setViewportSize({ width: 1280, height: 900 });
```

6. **JavaScript Evaluation (page.evaluate):**
```javascript
const order = await page.evaluate(() => {
  const ids = ['products', 'kits', 'testimonials'];
  return Object.fromEntries(ids.map((id) => {
    const el = document.getElementById(id);
    return [id, el ? el.getBoundingClientRect().top + window.scrollY : null];
  }));
});

expect(order.kits).toBeGreaterThan(order.products);
```

7. **Waiting & Timing:**
```javascript
await page.waitForTimeout(300);      // Fixed delay (use sparingly)
await page.waitForTimeout(1400);     // For lazy loading (1400ms = skeleton delay)
await expect.soft(element).toBeVisible();  // Wait + assert in one
```

## Mocking

**Framework:** Playwright built-in interception (not using external mock library)

**Patterns:**

1. **Console Error/Warning Capture:**
```javascript
const consoleErrors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') {
    consoleErrors.push(msg.text());
  }
});
page.on('pageerror', (error) => {
  consoleErrors.push(`[pageerror] ${error.message}`);
});

// Later assert
expect.soft(consoleErrors, 'Console errors found...').toEqual([]);
```

2. **Cookie Banner Management (implicit mock):**
```javascript
// Test assumes cookie banner state; handles optionally
if (await cookieAccept.isVisible().catch(() => false)) {
  await cookieAccept.click();
}
```

3. **DOM State Queries (no external mocking needed):**
```javascript
const heroIndexBefore = await getActiveDotIndex();
await page.waitForTimeout(5500);
const heroIndexAfter = await getActiveDotIndex();
expect.soft(heroIndexAfter !== heroIndexBefore).toBeTruthy();
```

**What to Mock:**
- Not applicable — tests run against real running server (Python http.server)
- Server configured in `playwright.docs.config.cjs`:
```javascript
webServer: {
  command: 'python -m http.server 8000',
  port: 8000,
  reuseExistingServer: true,
  timeout: 30000
}
```

**What NOT to Mock:**
- Network requests to backend API (not mocked — tests real integration)
- Local storage operations (real localStorage used)
- IndexedDB or other browser storage (real operations)
- GA4 tracking (wrapped with try-catch, not verified in tests)

## Fixtures and Factories

**Test Data:**
- No fixture files or factory libraries used
- Test data embedded in test code where needed
- Example:
```javascript
const HOME_URL = 'http://127.0.0.1:8000/index.html?cro-test=1';
const breakpoints = [1440, 1024, 768, 640, 375];
```

**Location:**
- Constants at top of test file
- Query selectors defined inline or as extracted functions

## Coverage

**Requirements:**
- No coverage requirements enforced
- No coverage thresholds configured

**View Coverage:**
- Playwright does not generate coverage reports (E2E tests, not unit tests)
- To measure coverage, would require separate instrumentation (Nyc, Istanbul)

## Test Types

**Unit Tests:**
- Not applicable — no unit testing framework (Jest, Vitest, Mocha)
- All testing done via E2E/browser automation

**Integration Tests:**
- Scope: Full browser integration tests
- Approach: Playwright E2E tests verify entire user flows
- Example: Add to cart, search, filter, navigate hero carousel
- Tests real DOM, real CSS, real JavaScript execution
- File: `.opencode/browser-validation.spec.js`

**E2E Tests:**
- Framework: Playwright
- Config: `playwright.docs.config.cjs`
- Scope: Critical user journeys
  - Hero carousel auto-advance + manual navigation
  - Product filtering by category/price/tag
  - Search with auto-complete dropdown
  - Add to cart + cart badge increment
  - FAQ accordion (exclusive open)
  - Back-to-top button visibility
  - Newsletter form submission
  - WhatsApp popup toggle
  - Mobile menu focus management
  - Responsive layout at 5 breakpoints

**CRO Tests (Conversion Rate Optimization):**
- File: `docs/homepage-cro.spec.js`
- Focus: Conversion-critical user flows
  - Hero emphasis on purchase intent
  - Product filters refine products (show/hide correctly)
  - Section order prioritizes social proof + FAQ before newsletter
  - CTA copy sharpens purchase intent (specific button text)
  - Mobile quick-buy bar keeps purchase actions visible

## Common Patterns

**Async Testing:**
```javascript
test('async operation', async ({ page }) => {
  const result = await page.evaluate(() => {
    return new Promise(resolve => {
      setTimeout(() => resolve('value'), 100);
    });
  });
  expect(result).toBe('value');
});

// With page navigation
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(delay);
```

**Error Testing (Console Errors):**
```javascript
const consoleErrors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') {
    consoleErrors.push(msg.text());
  }
});

// After test operations
expect.soft(consoleErrors).toEqual([]);
```

**Visibility & Interaction Testing:**
```javascript
// Check visibility
await expect(page.locator('.element')).toBeVisible();
await expect(page.locator('.element')).toBeHidden();

// Check text content
await expect(page.locator('.hero')).toContainText('Comprar Mais Vendidos');

// Check class presence
const isActive = await element.evaluate((el) => el.classList.contains('active'));
expect.soft(isActive).toBeTruthy();

// Interact
await element.click();
await element.hover();
await input.fill('search term');
await input.press('Enter');
```

**DOM Counting & Comparisons:**
```javascript
const allVisible = await page.locator('#productsGrid .product-card:visible').count();
await page.locator('.filter-pill').getByText('Até R$50').click();
await page.waitForTimeout(250);
const filteredVisible = await page.locator('#productsGrid .product-card:visible').count();

expect(filteredVisible).toBeGreaterThan(0);
expect(filteredVisible).toBeLessThan(allVisible);
```

**Responsive Testing:**
```javascript
const breakpoints = [1440, 1024, 768, 640, 375];
for (const width of breakpoints) {
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(120);
  const hasOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > (window.innerWidth + 1);
  });
  expect.soft(hasOverflow, `Horizontal overflow detected at ${width}px`).toBeFalsy();
}
```

**Animation/Timing Testing:**
```javascript
// Test carousel auto-advance
const getActiveDotIndex = async () => page.evaluate(() =>
  Array.from(document.querySelectorAll('.hero__dot')).findIndex((dot) =>
    dot.classList.contains('active')
  )
);

const heroIndexBefore = await getActiveDotIndex();
await page.waitForTimeout(5500);  // Wait for auto-advance
const heroIndexAfter = await getActiveDotIndex();
expect.soft(heroIndexAfter !== heroIndexBefore).toBeTruthy();
```

**Counter/Animation Sampling:**
```javascript
const sampledValues = [];
for (let i = 0; i < 10; i++) {
  const text = (await trustTarget.textContent() || '').trim();
  sampledValues.push(parseFirstNumber(text));
  await page.waitForTimeout(220);
}
const finiteSamples = sampledValues.filter((num) => Number.isFinite(num));
const minSample = Math.min(...finiteSamples);
const maxSample = Math.max(...finiteSamples);
expect.soft(minSample < maxSample && maxSample > 0).toBeTruthy();
```

**Focus Management Testing:**
```javascript
// Check if focus is inside element
const autoFocusInsideMenu = await page.evaluate(() => {
  const menu = document.querySelector('.mobile-menu');
  return !!menu && menu.contains(document.activeElement);
});
expect.soft(autoFocusInsideMenu).toBeTruthy();

// Test keyboard navigation
await menuLast.focus();
await page.keyboard.press('Tab');
const loopedToFirst = await page.evaluate(() =>
  document.activeElement?.classList.contains('mobile-menu__close')
);
expect.soft(loopedToFirst).toBeTruthy();

// Test Escape close
await page.keyboard.press('Escape');
const menuClosed = await page.evaluate(() =>
  !document.querySelector('#mobileMenuOverlay')?.classList.contains('active')
);
expect.soft(menuClosed).toBeTruthy();
```

---

*Testing analysis: 2026-03-14*
