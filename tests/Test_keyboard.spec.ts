import { test, expect, Locator } from '@playwright/test';


//locators

test("Check Ny Application",async({ page }) => {
await page.goto('https://demo.automationtesting.in/Register.html')
await page.locator('//*[@id="basicBootstrapForm"]/div[1]/div[1]/input').fill("Anjani")
await page.keyboard.press('ControlOrMeta+A')
await page.keyboard.press('ControlOrMeta+C')
await page.keyboard.press('Tab')
await page.keyboard.press('ControlOrMeta+V')
//await page.getByPlaceholder('Last Name').fill('Talluri')


//await page.locator('//input[@value="FeMale"]').click()
await page.pause()

});