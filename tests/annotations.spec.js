

//Annotation:-

import {test,expect} from '@playwright/test'
import path from 'path'

/*
Annotation in playwright :: 
/*
 Special behaviour applied on the script that help us in controlling the execution of testcasse 
 it is a way to add meta data to the testcase 
 It will help us in controlling , categoriging ...and grouping the testcase . 


// Different types of Annotations: 
1. test.describe()** - used for grouping the testcase together 
2. test.only() - only one particular testcase will get executed. 
3. test.skip() - used to skip the execution of any testcase 
4. test.fixme()** - if there is bug present in the backlog then fixme annotations is applied. 
5. test.slow()- it is going to increase the execution time by triple. 
6. test.fail() -testcase will get failed, even if the steps are working fine. 
test.dexcribe:- test.only,test.skip not able to use with test.describe operation

// test.describe('fill the form',()=>{
Above data =test.describe used to the group the multiple test cases in sheet 

*/


test.fail('form' ,async({page})=>{
await page.goto('https://demoqa.com/automation-practice-form')
const firstname=page.locator('#firstName')
await firstname.click()
await firstname.fill('AKASH')
const lastname=page.locator('#lastName')
await lastname.click()
await lastname.fill('CHOUGALE')
})

test.fixme('data',async({page})=>{
    //fixme:- Used if the bug present then test case also skipped
    await page.goto('https://demoqa.com/automation-practice-form')
const email=page.getByPlaceholder('name@example.com')
await email.click()
await email.fill('akash.chougale@phicommerce.com')
await page.waitForTimeout(3000)
//await page.getByRole('radio',{ name: 'Male' }).first().click();
await page.getByText('Male', { exact: true }).click()
await page.getByPlaceholder('Mobile Number').fill('9075764837')

})

test('data2',async({page})=>{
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

