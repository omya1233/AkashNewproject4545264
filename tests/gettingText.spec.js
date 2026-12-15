import{test,expect} from '@playwright/test'

test('textbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
const textvalue=await page.getByText('Data Entry Form').textContent()
//Here textcontent will be capture the text from the location
console.log(textvalue)

//To capture the multiple element::
const alltext=await page.locator('.title').allInnerTexts()
console.log(alltext)


})