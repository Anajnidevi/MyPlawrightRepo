import { test, expect } from '@playwright/test';
test('Amazon Register @sanity', async ({ page }) => {
  await page.goto('https://www.amazon.in');
});
test('Demo Register Page @smoke ', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Alerts.html');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Alerts');
  await page.locator('//a[@href="#Textbox"]').click()
  page.on('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept("hello babu")
  // await dialog.dismiss();
  });
  await page.locator('//*[@id="Textbox"]/button').click()
});
test('youtube home page',{tag: '@regression' } ,async ({ page }) => {
  await page.goto('https://www.youtube.in');
});