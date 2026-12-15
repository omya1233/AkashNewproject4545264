import {test,expect} from '@playwright/test'
test('calender',async({page})=>{

    await page.goto('https://www.tutorialspoint.com/selenium/practice/date-picker.php')
    await page.locator('#datetimepicker1').click()
    await page.waitForTimeout(3000)
    await page.locator('.flatpickr-monthDropdown-months').first().click()
    //above .first() used if same more than locator present then use this
    //.last()-For last locator option selction
    //nth(3)-any of locator selection
    await page.waitForTimeout(3000)
    //select option useing index based
    await page.locator('.flatpickr-monthDropdown-months').first().selectOption(6)    
    await page.waitForTimeout(3000)
    //Below option getbytext used if want to select exact value then use {exxact:true}
    await page.getByText('7',{exact:true}).first().click()
    // await page.locator('.numInput cur-year').fill(2026).click()
    await page.waitForTimeout(3000)
})

//Calender and all the module 4 topic pracice:- demoqa.com/automation-practice-form :-Link