import { test, expect } from "@playwright/test";

import { LoggedinPage } from "../pages/loginpage";

import jsondata from '../testdata/login.json'


let aka:LoggedinPage
//Here declared the variable gloabally
//let aka=In js

test.beforeEach(async({page})=>{
  aka=new LoggedinPage(page)
    //create the object of the class to access the methods and locator of the loginpage class
    await aka.goto(jsondata.url)

  
})

test('login with valid data',async({})=>{
  await aka.loginwithvaliddata(jsondata.user,jsondata.pass)

})

test('login with Invalid data',async({})=>{
  await aka.loginwithvaliddata(jsondata.user,jsondata.invalidpass)
  await expect.soft(aka.error).toBeVisible()
  await expect.soft(aka.error).toHaveText(jsondata.errormsg)

})
