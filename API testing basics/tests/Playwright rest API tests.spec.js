const { test, expect } = require('@playwright/test');

test('GET request', async ({ request }) => {
  
  
  const response = await request.get('https://reqres.in/api/users?page=2', { 
    headers: {
        'x-api-key': 'reqres-free-v1'
    }
  });
  
  expect(response.ok()).toBeTruthy(); 
  expect(response.status()).toBe(200); 
  console.log(response.ok());
  console.log(response.status());

  
  const responseBody = await response.json();
  console.log(responseBody);

  expect(responseBody).toHaveProperty('data');

  const firstUser = responseBody.data[0];
  console.log('First user:', firstUser);

  for (let i = 0; i < responseBody.data.length; i += 2) { 
    const user = responseBody.data[i]; 
    console.log(`User at index ${i}:`, user); 
  }


  const id = firstUser.id;  
  const email = firstUser.email;
  const firstName = firstUser.first_name;
  const lastName = firstUser.last_name;
  const avatar = firstUser.avatar;

  console.log('ID:', id); 
  console.log('Email:', email); 
  console.log('First Name:', firstName);
  console.log('Last Name:', lastName);
  console.log('Avatar:', avatar);

  expect(firstUser).toHaveProperty('id'); 
  expect(firstUser).toHaveProperty('email');
  expect(firstUser).toHaveProperty('first_name');
  expect(firstUser).toHaveProperty('last_name');
  expect(firstUser).toHaveProperty('avatar');
  

  expect(responseBody.data.length).toBeGreaterThan(0); 

  expect(firstUser.id).toBeGreaterThan(0);   

  expect(firstUser.email).toMatch(/@reqres.in$/) 
  expect(response.headers()['content-type']).toContain('application/json');

  console.log(response.headers()["content-type"]);

});