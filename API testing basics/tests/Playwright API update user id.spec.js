const { test, expect } = require('@playwright/test'); 

test('PUT request', async ({ request }) => {
    let updatedUserData={
        userId:9999
    } 
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data:updatedUserData
    });
    let body = await response.json();
    console.log(response.status());
    expect(response.status()).toBe(200);
    expect(body.userId).toBe(9999);
})