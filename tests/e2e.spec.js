
import{test,expect} from '@playwright/test'

let email="jegow99556@flosek.com"
let password='Test@123'
let country='Singapur'
//Above is the test data like Page object method

test('end end testing',async({page})=>{

await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
await page.locator('#userEmail').fill(email)
await page.locator('#userPassword').fill(password)
await page.locator('#login').click()

//Validate login happened or not 
await expect.soft(page.locator('.btn.btn-custom').nth(2)).toBeVisible();

//click on any product to add to cart

await page.locator('.btn w-10 rounded').first().click()
await page.waitForTimeout(3000)

//Click on the cart icon
await page.locator('.btn.btn-custom').nth(2).click()

//click on checkout button

await page.getByText('Checkout' ,{exact:true}).click()
await expect (page).toHaveTitle()
await page.waitForTimeout(3000)

//Provide the country name

await page.getByPlaceholder('Select Country').fill(country)
await page.waitForTimeout(3000)

//click on place order

await page.getByRole('button',{name:'Place Order '}).click()
await page.waitForTimeout(3000)

})