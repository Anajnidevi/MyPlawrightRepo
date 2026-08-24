import { test, expect, Locator } from '@playwright/test';


//locators
/*
test("Check Ny Application",async({ page }) => {
await page.goto('https://demo.automationtesting.in/Register.html')
await page.locator('//*[@id="basicBootstrapForm"]/div[1]/div[1]/input').fill("Anjani")


//await page.locator('//input[@value="FeMale"]').click()
await page.pause()

});
*/
/*
test("clcikc the dropdowns",async({ page }) => {
    console.log("hello")
 await  page.goto('https://demo.automationtesting.in/Register.html')
 await  page.locator('//*[@id="basicBootstrapForm"]/div[1]/div[1]/input').fill("Anjani")
 //await  page.locator('#Skills').selectOption('Python')
 // await  page.locator('#Skills').selectOption({index :3})
  await  page.locator('#Skills').selectOption({label:'Java'})
  // print all values from dropdwon
  let vals=await page.locator('#Skills').allTextContents()
  console.log(vals.join(', '))
  for(let a of vals)
  {
  //  console.log(a)
  }
 await  page.pause()

});*/

test("clcikc the multi dropdowns",async({ page }) => {
    console.log("hello")
 await  page.goto('https://demo.automationtesting.in/Register.html')
  await  page.locator('#country').selectOption('Japan')

 await  page.locator('//*[@id="basicBootstrapForm"]/div[1]/div[1]/input').fill("Anjani")
await page.locator('#msdd').click()
let lan :string[]=["English","French"]
/*
await page.getByText('English').click()
await page.getByText('French').click()
await page.getByText('Spanish').click()
*/
for( let l of lan)
{
   await page.getByText(l).click() 
}
//await page.locator('#imagesrc').setInputFiles('')
 await  page.pause()

}); 