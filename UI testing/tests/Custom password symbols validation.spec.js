import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://www.roboform.com/password-generator');
    await page.click("//span[@class='got-it']");

    let az=await page.locator("//label[normalize-space()='a - z']");
    let numbers=await page.locator("//label[normalize-space()='0 - 9']");
    let specialCharacters=await page.locator("//label[@for='check-character']");
    let AZ=await page.locator("//label[normalize-space()='A - Z']");
    await az.click();
    await numbers.click();
    await specialCharacters.click();
    await AZ.click();

    let massiv=['=', '+', '!', '?', '-'];
    let input=await page.locator("//input[@id='symbols-character']");
    let randomIndex;
    let randomMassiv='';
    for(let i=0;i<3;i++){
        randomIndex=Math.floor(Math.random()*massiv.length);
        randomMassiv+=massiv[randomIndex];
        
    }
    await input.fill(randomMassiv);
    await page.waitForTimeout(2000);
    let inputs=await input.inputValue();
    let flag=true;
    for(let j=0;j<inputs.length;j++){
        let inputs2=inputs[j];
        console.log(inputs2);
        if(!massiv.includes(inputs2)){
            flag=false;
        }
    }
    console.log(flag);

    await page.waitForTimeout(3000);
})