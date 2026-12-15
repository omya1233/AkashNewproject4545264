import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loggedinpage'


//above line used to the access the data from loginpage class


//declared the hardcoded value with test data
//Test data always present in the form of json


const url="https://practicetestautomation.com/practice-test-login/"
let user='student'
let pass='Password123'
let invalidpass='aldklkd'
let errormsg='Your password is invalid!'

  let akash
  //let akash:Loginpage---This is Typescript
  //Above we declared the variable gloablly so we dont need to call in every cases
//apply the hooks concept
//Here we used beforeeach =to lunch the url every test cases to avoid repetation of the code
test.beforeEach(async({page})=>{
  //here we craete the object of the class 
  //To avoid object in every test cases declared variable it globally
  akash=new LoginPage(page)
   
    //create the object of the class to access the methods and locator of the loginpage class
    await akash.naviagtetourl(url)
})



test('login with valid data',async({})=>{
akash.login(user,pass) 

})

test('login with invalid data',async({})=>{
    akash.login(user,invalidpass)
    await expect(akash.error).toBeVisible()
    await expect(akash.errormsg).toHaveText(errormsg);

  
})
