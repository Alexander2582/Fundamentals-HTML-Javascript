require('dotenv').config();
const { test, expect } = require('@playwright/test'); 

test('PUT request', async ({ request }) => {
  
  const updatedUserData = {
        name: 'John Doe',
        job: 'Software Engineer',
  };
  const response = await request.put('https://reqres.in/api/users/2', { 
  headers: {
        'x-api-key': process.env.REQRES_API_KEY
    }, 
    data:updatedUserData
  });
  
  let body= await response.json();
  
  let name=body.name;
  console.log(name);
  expect(body).toHaveProperty('name');
  
  
  
  
})