/*

Use the Below url to perform the API automation using playwright

url:-https://app.reqres.in/dashboard

API key:-free_user_d426ce2f4e3932ce1c1620d81055a2c26f4c2f943a1f0f2a
[Above API key i svery Important as per the API testing]

Get:-Get or retrive the data from the server
Post:-To create the data in the server
Put:-To update the data in the server
Patch:-To update the specific data in the server
delete:-To delete the data from the server  


*/
import { test, expect } from '@playwright/test';

const API_KEY = 'free_user_d426ce2f4e3932ce1c1620d81055a2c26f4c2f943a1f0f2a';

test('get response', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users?page=1', {
    headers: {
      'X-api-key': API_KEY
    }
  });

  expect(response.status()).toBe(200);
  const jsondata = await response.json();
  console.log(jsondata);
});



//Post request:-


test('Post response', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/users', {
    headers: {
      'X-api-key': API_KEY
    },
    data:{

    "name":"AKASH",
    "job":"QA",
"company":"ABC"  }
  })
  console.log('status to be',response.status());
  //Above line used to get the actaul status code of the response,if you dont know the status code of the response then use this line to get the status code of the response.
  console.log(await response.json());
  expect(response.status()).toBe(201);
});

//Put Method:-

test('Put response', async ({ request }) => { 

     const response = await request.put('https://reqres.in/api/users/2', {
    headers: {
      'X-api-key': API_KEY
    },
    data:{

    "name":"Sunita",
    "job":"Senior QA Engineer",
    "company":"ABC"
  }
  })
  console.log('status to be',response.status());
  //Above line used to get the actaul status code of the response,if you dont know the status code of the response then use this line to get the status code of the response.
  console.log(await response.json());
  expect(response.status()).toBe(200);
});


//Delete Method:-

//Here no response body will be there for delete method, 
// so we will not use the response.json() method to get the response body.
test('Delete response', async ({ request }) => {

     const response = await request.delete('https://reqres.in/api/users/2', {
    headers: {
      'X-api-key': API_KEY
    }
  })
  console.log('status to be',response.status());
  //Above line used to get the actaul status code of the response,if you dont know the status code of the response then use this line to get the status code of the response.
// console.log(await response.json());
  expect(response.status()).toBe(204);
});

    
//Patch Method:-

test('Patch response', async ({ request }) => { 

     const response = await request.patch('https://reqres.in/api/users/2', {
    headers: {
      'X-api-key': API_KEY
    },
    data:{

    "name":"Sunita",
    "job":"Senior QA Engineer",
    "company":"ABC"
  }
  })
  console.log('status to be',response.status());
  //Above line used to get the actaul status code of the response,if you dont know the status code of the response then use this line to get the status code of the response.
  console.log(await response.json());
  expect(response.status()).toBe(200);
});
