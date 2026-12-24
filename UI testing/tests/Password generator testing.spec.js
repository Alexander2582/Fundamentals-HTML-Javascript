import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://www.roboform.com/password-generator');
    await page.click("//span[@class='got-it']");

    await page.click("//label[normalize-space()='Advanced Settings']");
    await page.waitForSelector("//label[normalize-space()='Hexadecimal 0-9, A-F']");
    await page.click("//label[normalize-space()='Exclude similar characters']");
    await page.click("//label[normalize-space()='Hexadecimal 0-9, A-F']");
    await page.click("//button[@id='button-password']");
    await page.waitForTimeout(2000);
    await page.waitForSelector('//li[@class="password-letter"]')
    let passwords=await page.$$('//li[@class="password-letter"]');
    let password='';
    for(let i=0;i<passwords.length;i++){
        password+=await passwords[i].textContent();
    }
    console.log(password);
    let regEx=/[0-9]|[A-F]/;
    expect(regEx.test(password)).toBeTruthy();

    await page.waitForTimeout(2000);
})