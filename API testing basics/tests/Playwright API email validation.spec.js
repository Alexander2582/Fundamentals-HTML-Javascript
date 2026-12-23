const { test, expect } = require('@playwright/test'); 

test('GET request', async ({ request }) => {
  
  
  const response = await request.get('https://fakestores.onrender.com/api/users', { 
  
  });
  let body=await response.json();
  
  for(let i=0;i<body.users.length;i++){
    let email=body.users[i].email;
    let regEx=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    expect(regEx.test(email)).toBeTruthy();
    }
})