/*
trace viewer:-
which will help us to debugging the code and understanding the actual error
Trace need to be configured inside the config file

//Screenshot handling:-

It is configured in config file ,but it will capture the images after performing all the action

There can be 3 types of the screenshot:-
Full page including the scroll
Visible page
specific element
*/

import{test,expect} from '@playwright/test'
test('screenshot',async({page})=>{
//first create the screenshot folder

await page.goto('https://www.tutorialspoint.com/selenium/practice/date-picker.php')
//Full page screenshot
//Below we used path:screenshot folder with extension)
await page.screenshot({path:"screenshot/fullpage.png",fullPage:true})

//visible page
await page.screenshot({path:"screenshot/visible.png"})

//specific element
await page.locator('.accordion-button collapsed').screenshot({path:"screenshot/element.png"})

})


//retry mechanisum:- If any test cases failed in one file then only that test cases run 3 times

//For that use configuration like:-  /* Retry on CI only */ retries: //process.env.CI ? 2 : 2,

