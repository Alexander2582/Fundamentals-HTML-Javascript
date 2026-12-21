const { test, expect } = require('@playwright/test'); 

test('GET request', async ({ request }) => {
  
  
  const response = await request.get('https://fakestoreapi.com/users?sort=desc', { 
  
  });
  
  let body=await response.json();
  
  for(let i=0;i<body.length;i++){
    let id=body[i].id;
    console.log(id);
    for(let j=1;j<id;j++){
      expect(id).toBeGreaterThan(id-1);
    }
  }
  
})