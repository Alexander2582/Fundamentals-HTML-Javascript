const { test, expect } = require('@playwright/test'); 

test('GET request', async ({ request }) => {
  
  
  const response = await request.get('https://fakestoreapi.com/carts?userId=1', { 
  
  });
  let body=await response.json();
  let count=0;
  for(let i=0;i<body.length;i++){
    let products=body[i].products;
    for(let j=0;j<products.length;j++){
        let quantity=products[j].quantity;
        count=count+quantity;
        
    }
  }
  console.log(count);
})