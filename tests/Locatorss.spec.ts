import { test, expect, Locator } from '@playwright/test';


//locators
/*
test("Check Ny Application",async({ page }) => {
await page.goto('https://www.amazon.in')
await page.locator('//*[@id="twotabsearchtextbox"]').fill('Moto')

//await page.locator('#twotabsearchtextbox').fill('Oppo')
await page.locator('#nav-search-submit-button').click()

//await page.locator('//input[@id="twotabsearchtextbox"]').fill("Iphone")
await page.pause()

});
*/
// default locators
test("Check Ny Application with deafult locators",async({ page }) => {
await page.goto('https://www.amazon.in')
//await page.goto('https://demo.automationtesting.in/Register.html')
// page.getByAltText()
//await page.getByAltText('Refrigerators').click()
//await page.locator('//img[@alt="Refrigerators"]').click()
// getBy Text
//console.log(await page.getByText('Up to 75% off | Deals on headphones').textContent())
//await page.getByText('Amazon Pay').click()

// place holder
//await page.getByPlaceholder('Search Amazon.in').fill("redmi")
//await page.locator('#nav-search-submit-button').click()
// getLable
//await page.getByLabel('Search Amazon.in').fill("Nike")

await expect(page.getByTitle('Amazon.in : redmi')).toContainText('redmi')

const title:Locator=page.getByTitle('Amazon.in : redmi')
await expect(title).toHaveText('Amazon')

// getroleBy

//await page.getByRole('link',{name:'Prime Video'}).click()
// getBytestid

//await page.getByTestId('DesktopFlexWatchNowOverlayTemplate').click()


await page.pause()

});
