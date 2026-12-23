const { test, expect } = require('@playwright/test'); 

test('GET request', async ({ request }) => {
  
  
  const response = await request.get('https://reqres.in/api/users?page=2', { 
    headers: {
        'x-api-key': 'reqres-free-v1'
    }
  });

  let get=await response.json();
  console.log(get);
  expect(get.support.text.length>50).toBeTruthy();
  expect(get.data.length).toBeGreaterThan(0);
  for(let i=0;i<get.data.length;i++){
    let data=get.data[i];
    expect(data.avatar.endsWith('jpg')).toBeTruthy();
  }
  
})