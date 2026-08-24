import { test, expect } from '@playwright/test';

/*

Asserts
*/


test("Check My Application",async({ page }) => {
await page.goto('https://www.demoblaze.com/index.html')
console.log("hello anjani")
//await expect(page).toHaveTitle("STORE");
//await expect(page.locator('#naya')).toBeVisible()
//await expect(page.locator('#cat')).toHaveText('CATEGORIES')
//await page.locator('#login2').click
//await expect(page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]')).toBeEnabled()
await expect(page).toHaveURL(/index/)


});

test("soft assert Check My Application",async({ page }) => {
await page.goto('https://www.demoblaze.com/index.html')
//console.log("hello anjani")
//await expect(page).toHaveTitle("STORE");
//await expect(page.locator('#naya')).toBeVisible()
//await expect(page.locator('#cat')).toHaveText('CATEGORIES')
//await page.locator('#login2').click
//await expect(page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]')).toBeEnabled()
//await expect.soft(page).toHaveURL(/ts/)

await page.locator('#login2').click()
await page.locator('#loginusername').fill('demo')
await page.locator('#loginpassword').fill('demo')
await page.locator('//*[@id="logInModal"]/div/div/div[3]/button[2]').click()
await expect.soft(page.locator('#nameofuser')).toHaveText('Welcome demo')
await expect.soft(page.locator('#logout2')).toBeVisible()
console.log("Good morning anjani")


await page.pause()
});