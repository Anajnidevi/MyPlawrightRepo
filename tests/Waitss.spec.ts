import { test, expect } from '@playwright/test';

/*

Timeouts-->dfeault timeut--30 seconds

*/


test.only("Check My default time for element ",async({ page }) => {
await page.goto('https://www.demoblaze.com/index.html')

console.log("hello anjani")
//test.setTimeout(70000)
await page.locator('#login52').click()



});

test("Check My default time for assert ",async({ page }) => {

    // defaut time is 5 seconds
await page.goto('https://www.demoblaze.com/index.html')

//await expect(page).toHaveTitle("STOREY",{timeout:10000});
//await page.waitForTimeout(20000)

console.log("hello anjani")
await expect(page).toHaveTitle("STORE");

});