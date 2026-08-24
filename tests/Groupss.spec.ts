import { test, expect } from '@playwright/test';
test.describe('Test group 1',()=>{

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});
test("Check Ny flipkart",async({ page }) => {
await page.goto('https://www.flipkart.in')

});
});
test.describe('Test group 2',()=>{



test("Check Ny AAmazon",async({ page }) => {
await page.goto('https://www.amazon.in')

});

test("Check Ny Myntra",async({ page }) => {
await page.goto('https://www.myntra.in')

});
});