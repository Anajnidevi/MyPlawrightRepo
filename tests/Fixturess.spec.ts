/*
Fixture
Resusable component
page,browser,conext
*/
import { test, expect, Locator } from '@playwright/test';
import { myuserFixture } from './Myfixture';


test("Check Ny Application",async({ page }) => {
await page.goto('https://demo.automationtesting.in/Register.html')
await page.locator('//*[@id="basicBootstrapForm"]/div[1]/div[1]/input').fill(myuserFixture.myusername)
await page.getByPlaceholder('Last Name').fill('Talluri')

await page.pause()

});