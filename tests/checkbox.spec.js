import{test,expect} from '@playwright/test'
test('checkbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
//Here we stored the locator in one of the variable
    const days= page.getByRole('checkbox',{name:'Tuesday'})

    //PL-scrool happened automatically
    //To do the Scrolling Manually we used below methods

// await days.scrollIntoViewIfNeeded()
// await page.waitForTimeout(2000)
// await days.click()    //In click -We are not able to check the action happened previously or not 

 await days.scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)




await days.check()  
//Before performing an action check will also verify the value is already happened or not 
await page.waitForTimeout(2000)
await days.check()
//Assertion
await expect(days).toBeChecked()
await page.waitForTimeout(5000)
await days.uncheck()
//Here we uncheck the checkbox
await page.waitForTimeout(5000)
})



/*
Different Assertion or validation in the playwright:-

tohaveurl()--check if the page has url or not 
tohavetext()
tobevisible()
tobechecked()
tobeunchecked()



Note:-
Assertion:-It is used for Validation purpose or matched the Excpeted Result with Actual result

If the Assertion getting failed then the test case marked as failed
*/


/*
Heaeded:-Browser will  displyed on  the screen

Headless mode  -Browser will not displyed on  the screen

Note:-Dont use [-- headed command ] use config file for headed or headless mode


*/