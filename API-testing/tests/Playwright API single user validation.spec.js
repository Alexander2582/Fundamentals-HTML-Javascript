const { test, expect } = require('@playwright/test'); 

test('GET request', async ({ request }) => {
  
  
  const response = await request.get('https://reqres.in/api/users/2', { 
    headers: {
        'x-api-key': 'reqres-free-v1'
    }
  });

  let get=await response.json();
  console.log(get);
  expect(get.support.text.length>50).toBeTruthy();
})