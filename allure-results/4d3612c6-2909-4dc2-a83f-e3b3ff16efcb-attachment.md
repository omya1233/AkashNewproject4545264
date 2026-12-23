# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.js >> get response
- Location: tests\api.spec.js:18:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Test source

```ts
  1  | /*
  2  | 
  3  | Use the Below url to perform the API automation using playwright
  4  | 
  5  | url:-https://app.reqres.in/dashboard
  6  | 
  7  | API key:-free_user_d426ce2f4e3932ce1c1620d81055a2c26f4c2f943a1f0f2a
  8  | [Above API key i svery Important as per the API testing]
  9  | 
  10 | 
  11 | */
  12 | 
  13 | import {test,expect} from '@playwright/test'
  14 | import { request } from 'node:http'
  15 | 
  16 | const API_KEY='free_user_d426ce2f4e3932ce1c1620d81055a2c26f4c2f943a1f0f2a'
  17 | 
  18 | test('get response',async({request})=>{
  19 | const response= await request.get('https://app.reqres.in/dashboard',{
  20 |  headers:{
  21 |     'X-api-key': API_KEY
  22 |  }
  23 | 
  24 | })
  25 | 
> 26 | expect(response.status()).toBe(200)
     |                           ^ Error: expect(received).toBe(expected) // Object.is equality
  27 | const jsondata=await response.json()
  28 | console.log(jsondata)
  29 | })
```