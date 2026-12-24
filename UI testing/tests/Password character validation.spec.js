import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://www.roboform.com/password-generator');
    await page.click("//span[@class='got-it']");

    let az=await page.locator("//label[normalize-space()='a - z']");
    let numbers=await page.locator("//label[normalize-space()='0 - 9']");
    let specialCharachters=await page.locator("//label[@for='check-character']");
    await az.click();
    await numbers.click();
    await specialCharachters.click();
    await page.click("//button[@id='button-password']");
    
    await page.waitForTimeout(2000);
    await page.waitForSelector('//li[@class="password-letter"]');
    let passwords=await page.$$('//li[@class="password-letter"]');
    let password='';
    console.log(passwords.length);
    for(let i=0;i<passwords.length;i++){
        password+=await passwords[i].textContent();
        
        
        }
        console.log(password);
        
    let regEx=/[A-Z]/;
    console.log(regEx.test(password));

    await page.waitForTimeout(2000);
})