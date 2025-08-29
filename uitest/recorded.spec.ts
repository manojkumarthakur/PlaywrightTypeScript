import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Playwright logo Playwright' }).click();
  await page.locator("//a[@class='navbar__item navbar__link'][text()='Community']").click();
  console.log("running recorded test....");
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('heading', { name: 'Installing PlaywrightDirect' }).click();
  await page.getByRole('heading', { name: 'Using npm, yarn or pnpmDirect' }).click();
  await page.locator('.tabs > li:nth-child(2)').first().click();
  await page.locator('.tabs > li:nth-child(3)').first().click();
  await page.getByText('create playwright').nth(1).click();
  await page.getByRole('tabpanel').filter({ hasText: 'pnpm create playwright' }).getByLabel('Copy code to clipboard').click();
  
});