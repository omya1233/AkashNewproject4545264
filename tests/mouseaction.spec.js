/*
Mouse and keyboard action

click/left click----click()
right click---click({button:'Right'})
double click---dbclick()
scroll---scrollintoviewifneeded()
mouse hover---hover()
drag and drop---find the source locator and destination locator then use down and up methods

*/

import{test,expect} from '@playwright/test'

test('right and double click' ,async({page}) =>{

    await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
    await page.getByText('right click me').click({button:'right'})
    //assertrion

    await expect.soft(page.getByText('Paste')).toBeVisible()

        //double click:-
    await page.getByText('Double-Click Me To See Alert').dblclick()
    })
    
    //scroll:-This will happened automatically but we can it manually then use below methods

    test('scroll on page',async({page})=>{

        await page.goto('https://testautomationpractice.blogspot.com/')
        await page.locator('#singleFileInput').scrollIntoViewIfNeeded()
        await page.waitForTimeout(3000)
    })

    //Mouse hover:-Move the mouse to the particluar symbol or tab


    test('Mouse hover',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
await page.getByText('Blog').hover()
await expect.soft(page.getByText('Blog')).toBeVisible()
    })

    //drag and drop
    
    test('drag and drop',async({page})=>{

        await page.goto('https://testautomationpractice.blogspot.com/')
        
        //First we find the source and targate locator to perform drag and drop opeartions

        const drag=await page.locator('#draggable')
        const drop =await page.locator('#droppable')

        //Perform scroll opeation if needed 

        await drag.scrollIntoViewIfNeeded()
        await page.waitForTimeout(2000)

        //Perform mouse hover action if required
        await drag.hover()
        await page.mouse.down()//It will drag the element towards the targate locator
        

        await drop.hover()   //-- Here we move the mouse to the drop element
       await page.mouse.up()   //==It will drop the element to the targate location
    await page.waitForTimeout(3000)

    })

    /*
    Keyboard action:-
press enter,delete,insert,shift,tab,space,capslock
ctrl+A/V/Z/C
Number and special charactors
window,print,funtion button,backspaces tabs
arrows
*/

test('keyboard action',async({page})=>
{
        await page.goto('https://testautomationpractice.blogspot.com/')
await page.locator('#name').fill('Ak')
await page.waitForTimeout(3000)

//Keyboard actions
//Here type=Is only required for Keyboard action and Fill =Is used for normal
await page.keyboard.press('ArrowLeft')
await page.waitForTimeout(3000)
await page.keyboard.type('s')
await  page.waitForTimeout(3000)

//Arrow Right 

await page.keyboard.press('ArrowRight')
await page.waitForTimeout(3000)
await page.keyboard.type('s')
await page.waitForTimeout(3000)

//Tab and type data
await page.keyboard.press('Tab')
await page.waitForTimeout(3000)
await page.keyboard.type('Omya')
await page.waitForTimeout(3000)



})