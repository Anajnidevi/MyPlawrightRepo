import { test, expect, Locator } from '@playwright/test';

test('switch to alert', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Alerts.html');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Alerts');
  await page.locator('//a[@href="#CancelTab"]').click()
  page.on('dialog', async dialog => {
    console.log(dialog.message());
   // await dialog.accept();
   await dialog.dismiss();
  });
  await page.locator('//*[@id="CancelTab"]/button').click()
  await page.pause()
});

test.only('switch to alert with Text', async ({ page }) => {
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
  await page.pause()
});