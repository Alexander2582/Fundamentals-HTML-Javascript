const { test, expect } = require('@playwright/test');

test('PUT request', async ({ request }) => {
    let updatedUserData={
        userId:1,
        title:'APIhello',
        body:'hello world'
    }
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', { 
    
    data:updatedUserData
    });
    let main=await response.json();
    expect(response.ok());
    expect(response.status()).toBeGreaterThanOrEqual(200);

    console.log(main);
    expect(main.title).toContain('API');
    expect(main.id===main.userId).toBeTruthy();
    expect(updatedUserData.title===main.title).toBeTruthy();
})