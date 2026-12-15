import{test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loggedinpage'

import { ExcelUtils } from '../utils/excelUtils'
import path from 'path'

//take the filepath (where is my excel present) and sheetname(which sheet to be read)

const filepath=path.join(__dirname,'../testdata/login.xlsx')
const sheetname='Login'

//if the method is wriiten with keyword =static
//Then it can be accessed by using classname.methodname


//Below line of the code used in Typescript

// let datas
// //Declared the variable globally
// try{

//     datas=ExcelUtils.getexceldata(filepath,sheetname)

// }catch(e){
// console.log(e)
// }


const rows = ExcelUtils.getexceldata(filepath, sheetname);
const row = rows[0]

//Above line of the code used in Javascript

  let akash;
test.beforeEach(async({page})=>{
  akash=new LoginPage(page)
       await akash.naviagtetourl(row.url)
})

//Here row.username=As per excel sheet data need to be present

test('login with valid data', async () => {
  await akash.login(row.username, row.password);
  await expect(akash.successmsg).toBeVisible();
  await expect(akash.successmsg).toHaveText(row.successmessasg);
});

test('login with invalid data', async () => {
  await akash.login(row.username, row.invalidpass);
  await expect(akash.error).toBeVisible();
  await expect(akash.error).toHaveText(row.errormsg);
});

test('login with invalid data with username', async () => {
  await akash.login(row.invaliduser, row.password);
  await expect(akash.error).toBeVisible();
  await expect(akash.error).toHaveText(row.errormsguser);
});