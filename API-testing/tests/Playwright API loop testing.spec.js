const { test, expect } = require('@playwright/test'); 

test('GET request', async ({ request }) => {
  
  for(let i=0;i<3;i++){
    const response = await request.get('https://catfact.ninja/fact', {
  });

  let data=await response.json();
  
    console.log(data.fact);
    
  
  expect(data.fact.length>10).toBeTruthy();
  }

})