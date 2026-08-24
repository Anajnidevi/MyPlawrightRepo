import { test, expect, Locator } from '@playwright/test';


//Take screnshots

test("Check Ny Application withscreenshots",async({ page }) => {
await page.goto('https://demo.automationtesting.in/Register.html')
await page.locator('//*[@id="basicBootstrapForm"]/div[1]/div[1]/input').fill("Anjani")
await page.getByPlaceholder('Last Name').fill('Talluri')
await page.locator('//*[@id="basicBootstrapForm"]/div[2]/div/textarea').fill("Guntur\nAndrapradesh\nIndia")
await page.locator('//*[@id="eid"]/input').fill('abcd@gmail.com')
await page.locator('//*[@id="basicBootstrapForm"]/div[4]/div/input').fill('5454259785')
await page.getByLabel('FeMale').check()
//label[contains(text(),'Cricket')]
await page.locator('#checkbox1').check()
await page.locator('//*[@id="checkbox2"]').check()
await page.locator('#checkbox3').check()
await page.locator('#msdd').click()
let lan:string[]=["English", "French", "Spanish"]
for(let l of lan)
{
    await page.getByText(l).click()
}
await page.locator('//*[@id="basicBootstrapForm"]/div[7]/label').click()
await page.locator('#Skills').selectOption('Java')
await page.locator('#country').selectOption('Japan')
await page.locator('#yearbox').selectOption('2000')
await page.getByPlaceholder('Month').selectOption('August')
await page.locator('#daybox').selectOption('6')
await page.locator('#firstpassword').fill('1234')
await page.locator('#secondpasswor').fill('1234')
//ait page.locator('#imagesrc').setInputFiles('')
//await page.locator('//input[@value="FeMale"]').click()
//await page.pause()
await page.screenshot({

    path: 'screenshots/Anjani.png'
})
});