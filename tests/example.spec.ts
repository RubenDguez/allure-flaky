import { test, expect } from '@playwright/test';

test('flaky test has title', async ({ page }) => {
  await page.goto(process.env.FAIL === 'true' ? 'https://playwright.devs/' : 'https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('has strong title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
