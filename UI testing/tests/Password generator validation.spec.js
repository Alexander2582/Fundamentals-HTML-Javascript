import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://www.roboform.com/password-generator');
    await page.click("//span[@class='got-it']");

    let passwords=await page.$$("//div[@id='password-field']");
    let number=await page.locator("//input[@id='number-of-characters']").inputValue();
    let password3;
    
    for(let i=0;i<passwords.length;i++){
        let password=await passwords[i].textContent();
        let password2=await password.trim();
        password3=password2.length;
        
    }
    console.log("number of charachters "+password3);
    console.log("number "+number);
    expect(number==password3).toBeTruthy();
    
})