

//Dropdown:-
import{test,expect} from '@playwright/test'

test('dropdown',async({page})=>{

    //For dropdown if select tagname present then use inbuilt-Playwright method like selectoption
    //For non-select dropdown use locators options

    await page.goto('https://demoqa.com/select-menu')
    await page.waitForTimeout(2000)

    //To select option from dropdown with visible text[Lable] 
    await page.locator('#oldSelectMenu').selectOption({label:'Blue'})
 await page.waitForTimeout(2000)
 
    //To select option from dropdown with value attributes 
    await page.locator('#oldSelectMenu').selectOption({value:'4'})
 await expect.soft(page.locator('#oldSelectMenu')).toHaveValue('4')
    //To select option from dropdown with index
    await page.locator('#oldSelectMenu').selectOption({index:6})
    await expect.soft(page.locator('#oldSelectMenu')).toHaveValue('6')

    //To select multiple options from dropdown
    //For that use array 
    //[First click the dropdown option,[Array list]

 // By value

 await page.locator('#cars').scrollIntoViewIfNeeded()
await page.locator('#cars').selectOption([{value: 'audi'},{value:'saab'}]);
//  await expect.soft(page.locator('#cars')).toHaveText(['audi','saab'])

 await page.waitForTimeout(2000)

// By label (visible text)
await page.locator('#cars').selectOption([{ label: 'Opel' }, { label: 'Volvo' }]);
 await page.waitForTimeout(2000)

})

// // By index (zero-based)
// await page.locator('#cars').selectOption([{ index: 0 }, { index: 2 }]);

// // Mixed
// await page.locator('#cars').selectOption([{ value: 'volvo' }, { index: 2 }]);

