# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.js >> Post response
- Location: tests\api.spec.js:33:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 201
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
  12 | import { test, expect } from '@playwright/test';
  13 | 
  14 | const API_KEY = 'free_user_d426ce2f4e3932ce1c1620d81055a2c26f4c2f943a1f0f2a';
  15 | 
  16 | test('get response', async ({ request }) => {
  17 |   const response = await request.get('https://reqres.in/api/users?page=1', {
  18 |     headers: {
  19 |       'X-api-key': API_KEY
  20 |     }
  21 |   });
  22 | 
  23 |   expect(response.status()).toBe(200);
  24 |   const jsondata = await response.json();
  25 |   console.log(jsondata);
  26 | });
  27 | 
  28 | 
  29 | 
  30 | //Post request:-
  31 | 
  32 | 
  33 | test('Post response', async ({ request }) => {
  34 |   const response = await request.post('https://reqres.in/api/users', {
  35 |     headers: {
  36 |       'X-api-key': API_KEY
  37 |     },
  38 |     data:{
  39 | 
  40 |     "name":"AKASH",
  41 |     "job":"QA"    }
  42 |   })
  43 |   console.log('status to be',response.status());
  44 |   //Above line used to get the actaul status code of the response.
  45 |   console.log(await response.json());
> 46 |   expect(response.status()).toBe(200);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  47 | });
```