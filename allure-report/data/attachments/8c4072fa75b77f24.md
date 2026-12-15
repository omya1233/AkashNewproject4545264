# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpageUsingjson.spec.js >> login with valid data
- Location: tests\loginpageUsingjson.spec.js:19:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByText('Logged In Successfully')
Expected: visible
Received: undefined

```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test'
  2  | 
  3  | import { LoginPage } from '../pages/loggedinpage'
  4  | 
  5  | //To fetch the data from json then 
  6  | //Here :-import data from '../testdata/login.json'=[data =Ref variable We can add anyname]
  7  | 
  8  | import data from '../testdata/login.json'
  9  | 
  10 | /** @type {LoginPage} */
  11 |   let akash;
  12 | test.beforeEach(async({page})=>{
  13 |   akash=new LoginPage(page)
  14 |        await akash.naviagtetourl(data.url)
  15 | })
  16 | 
  17 | 
  18 | 
  19 | test('login with valid data',async({})=>{
  20 | await akash.login(data.user,data.pass) 
> 21 | await expect(akash.successmsg).toBeVisible()
     |                                ^ Error: expect(locator).toBeVisible() failed
  22 | await expect(akash.successmsg).toHaveText(data.successmessasg)
  23 | })
  24 | 
  25 | test('login with invalid data',async({})=>{
  26 |    await akash.login(data.user,data.invalidpass)
  27 |     await expect(akash.error).toBeVisible()
  28 |     await expect(akash.error).toHaveText(data.errormsg);
  29 | })
  30 | 
  31 | 
  32 | test('login with invalid data with username',async({})=>{
  33 |    await akash.login(data.invaliduser,data.pass)
  34 |     await expect(akash.error).toBeVisible()
  35 |     await expect(akash.error).toHaveText(data.errormsguser);
  36 | })
  37 | 
```