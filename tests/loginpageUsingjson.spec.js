import{test,expect} from '@playwright/test'

import { LoginPage } from '../pages/loggedinpage'

//To fetch the data from json then 
//Here :-import data from '../testdata/login.json'=[data =Ref variable We can add anyname]

import data from '../testdata/login.json'

/** @type {LoginPage} */
//Above is JSDOCComment=Used in Class declaration
//For Typescript:-used let akash:classname
  let akash;
test.beforeEach(async({page})=>{
  akash=new LoginPage(page)
       await akash.naviagtetourl(data.url)
})



test('login with valid data',async({})=>{
await akash.login(data.user,data.pass) 
await expect(akash.successmsg).toBeVisible()
await expect(akash.successmsg).toHaveText(data.successmessasg)
})

test('login with invalid data',async({})=>{
   await akash.login(data.user,data.invalidpass)
    await expect(akash.error).toBeVisible()
    await expect(akash.error).toHaveText(data.errormsg);
})


test('login with invalid data with username',async({})=>{
   await akash.login(data.invaliduser,data.pass)
    await expect(akash.error).toBeVisible()
    await expect(akash.error).toHaveText(data.errormsguser);
})
