import {test,expect} from '@playwright/test'
import path from 'path'

/*00

Role of the Runner:-

Below all the activity that Test-Runner performs

Opening and closing the browser
Generating the reports,trace,video,screenshot
Performing the retry,parallel testing,Connection to the DB


*******************

Playwright.config.js:-

fullyParallel: true: every test is independent and can go to any worker. Two tests from one file can run at the same time in different worker

fullyParallel: false (the default): different files run in parallel mode , but the tests inside a single file run one after another, in order, in the same worker.

testDir:- is the folder where Playwright looks for your test files.
*****
Worker:-

A worker is a helper that runs your tests.

Think of a shop with billing counters. Each counter serves one customer at a time. If there is 1 counter, customers are served one by one. If there are 3 counters, 3 customers are served at the same time.

In Playwright:

A worker is a counter.
A test is a customer.
Each worker opens its own browser and runs one test at a time.
So with 3 workers, 3 tests run at the same time. With 1 worker, tests run one after another.

More workers finish the tests faster. They also use more CPU and memory.


*************

Tags:- In order to categarised the test cases based on the certain critaria 
used tags to filter the test cases from the list of the testcases

Tags:- Smoke,sanity,regression,UI,API .Highlevel

syntax:-

npx playwright test --grep "regression"

npx playwright test --grep "regression|smoke"
*/


test('form @smoke' ,async({page})=>{
await page.goto('https://demoqa.com/automation-practice-form')
const firstname=page.locator('#firstName')
await firstname.click()
await firstname.fill('AKASH')
const lastname=page.locator('#lastName')
await lastname.click()
await lastname.fill('CHOUGALE')
})

test('data @regression',async({page})=>{
        await page.goto('https://demoqa.com/automation-practice-form')
const email=page.getByPlaceholder('name@example.com')
await email.click()
await email.fill('akash.chougale@phicommerce.com')
await page.waitForTimeout(3000)
//await page.getByRole('radio',{ name: 'Male' }).first().click();
await page.getByText('Male', { exact: true }).click()
await page.getByPlaceholder('Mobile Number').fill('9075764837')

})

test('data2 @sanity|regression',async({page})=>{
    test.slow()
  //Above test.slow :- Used with seperate test.slow opeartion
  //This makes the operation slow triple time
  //Other skip,fail,only used with reqular async line of the operation
    await page.goto('https://demoqa.com/automation-practice-form')
await page.locator('#dateOfBirthInput').click()
await page.locator('.react-datepicker__month-select').selectOption({value:'9'})
await page.getByText('13',{exact:true}).click()
await page.waitForTimeout(3000)
await page.locator('#dateOfBirthInput').click()
await page.locator('.react-datepicker__year-select').selectOption({label:'1996'})
await page.waitForTimeout(3000)
await page.getByText('13',{exact:true}).click()
await page.waitForTimeout(3000)
await page.getByRole('checkbox',{name: 'Sports'}).click()
await page.waitForTimeout(3000)
// const fileuload=page.locator('#uploadPicture')

//Upload the file through sever not from local system
//For that we need to join the 2 folder with path.join()

  const fileuload = path.join(__dirname, '../testdata/UTIIN261018EPIN.CTF');
  await page.locator('#uploadPicture').setInputFiles(fileuload);
await page.waitForTimeout(3000)

})
