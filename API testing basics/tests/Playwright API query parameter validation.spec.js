const { test, expect } = require('@playwright/test'); 

test('GET request', async ({ request }) => {
  
  
  const response = await request.get('https://api.nationalize.io/?name=nathaniel', {
   
  });
  let body=await response.json();
  const paramsString1 = "https://api.nationalize.io/?name=nathaniel";
  const searchParams1 = new URLSearchParams(paramsString1);
  let name = searchParams1.get("https://api.nationalize.io/?name");  
  expect(body.name===name).toBeTruthy();
})