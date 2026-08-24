import { test, expect } from '@playwright/test';

//Retry

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});


test("Check My Application for flaky ",async({ page }) => {
await page.goto('https://www.demoblaze.com/index.html')


await page.locator('#login2').click()
await page.locator('#loginusername').fill('demo')
await page.locator('#loginpassword').fill('demo')
await page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]').click()
await expect.soft(page.locator('#nameofuser')).toHaveText('Welcome demo')

//await page.waitForTimeout(26000)
await expect.soft(page.locator('#logout2')).toBeVisible()
console.log("Good morning anjani")

});
test("Check Ny Application",async({ page }) => {
await page.goto('https://www.amazon.in')
await expect(page).toHaveTitle(/Flipkart/);

});