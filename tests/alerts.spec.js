// Alerts:-
// /*
// Note:- In playwright 97% Alert handled Automatically
// Alerts:-Purpose of the alert is to display some info on the webpage
// By the time info is present on the page, we will not be able to perform any action on the page
// Alert is called as Dialog event in the Playwright
// Types
// Simple Alert:-Simple msg box with one accept button
// Confirmation Alert:-Alert with multiple button.(ok/submit/cancel)
// Prompt Alert:-Alert which accept the text value as well.
// How to handle alert:-
// 1.accept()----it will accept the alert (click on ok button)
// 2.dismiss()---cancel/reject the alert with the (clicking on the cancel button)
// 3.propmt---Alert which accept the text value as well
// */
// import {test,expect} from '@playwright/test'
// test('alerts',async({page})=>{
// await page.goto("https://demo.automationtesting.in/Alerts.html")
// //after the page is launched we need to launch alert mechanisum during alert handling
// page.on('dialog',(dialog) =>{
// dialog.accept()
// })
// //Find the locator which responsible for genetation of an alert
// //await page.getByRole('role',{name:'Alert with OK'}).click()
// //await page.waitForTimeout(3000)
// await page.getByRole('button',{name:'click the button to display an alert box:'}).click()
// await page.waitForTimeout(3000)
// /*
// In alert flow will be as per below:-
// A] First launch the URL
// B] Then excute the locator
// C] Then perfrom the alert mechnisum
// Here page.once:- used in alert mechanisum:- With this we will able to perform muliple alerts at a time
// With page.on :- We will perform only one alert at a time
// */
// })
// //Find the locator for the cinfirmation alert
// test('alerts1',async({page})=>{
// await page.goto("https://demo.automationtesting.in/Alerts.html")
// page.on('dialog',(dialog) =>{
// dialog.dismiss()
// })
// await page.getByRole('button', {name:'Alert with OK & Cancel'}).click()
// await page.waitForTimeout(3000)
// await page.getByRole('button',{name:'click the button to display a confirm box'}).click()
// await page.waitForTimeout(3000)
// })
// //Find the locator for the cinfirmation alert
// test('prompt alerts',async({page})=>{
// await page.goto("https://demo.automationtesting.in/Alerts.html")
// page.on('dialog',(dialog) =>{
// dialog.accept('Akash')
// //In prompt alert we need to pass the value
// })
// await page.getByRole('button', {name:'Alert with Textbox'}).click()
// await page.waitForTimeout(3000)
// await page.getByRole('button',{name:'click the button to demonstrate the prompt box'}).click()
// await page.waitForTimeout(3000)
// })
