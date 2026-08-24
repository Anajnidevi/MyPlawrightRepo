import { test, expect, Locator } from '@playwright/test';



test("Drag and drop",async({ page }) => {
await page.goto('https://jqueryui.com/droppable/')
const drag=await page.frameLocator('//*[@id="content"]/iframe').locator('#draggable')
const drop=await page.frameLocator('//*[@id="content"]/iframe').locator('#droppable')
await drag.dragTo(drop)

await page.pause()

});

test("Mouse Hover",async({ page }) => {
await page.goto('https://jqueryui.com/droppable/')
await page.locator("//a[text()='Development']").hover()

await page.pause()

});

test.only("Right clikc",async({ page }) => {
await page.goto('https://jqueryui.com/droppable/')
await page.locator("//a[text()='Development']").click({button:'right'})

await page.pause()

});