import { test, expect, Locator } from '@playwright/test';

test('switch to frame', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Frames.html');
  await page.frameLocator('#singleframe').locator('[type="text"]').fill("Anjani")
  await page.pause()
});
test.only('switch to multipframe', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Frames.html');
  await page.locator('//a[@href="#Multiple"]').click()
let mulfrms=  await page.frameLocator('//iframe[@src="MultipleFrames.html"]').frameLocator('//iframe[@src="SingleFrame.html"]')
mulfrms.locator('//input[@type="text"]').fill('Anjani T')

  //await page.frameLocator('//iframe[@src="MultipleFrames.html"]').frameLocator('//iframe[@src="SingleFrame.html"]').locator('//input[@type="text"]').fill('Anjani T')
  await page.pause()
});