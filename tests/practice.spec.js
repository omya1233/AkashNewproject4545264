import {test,expect} from '@playwright/test'
test('Locators',async({page})=>{
await page.goto("https://www.google.com/")
await page.locator('.gLFyf').click()
await page.loca
})
