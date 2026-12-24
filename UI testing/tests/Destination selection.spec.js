import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://www.rome2rio.com/');
    //await page.click('//p[@class="fc-button-label"]');

    let input=await page.locator("//*[@id='sM_5']");
    await input.click();
    await page.waitForTimeout(500);
    await input.fill("London");
    await page.waitForTimeout(1000);
    let destination=await page.locator('//ul[@role="listbox"]//li[@aria-selected="false"]');
    let count= await destination.count();
    for(let i=0;i<count;i++){
        let destinations=await destination.nth(i).textContent();
        console.log(destinations);
        if(destinations.includes("Central London, England")){
            await destination.nth(i).click();
            break;
        }
        }
    await page.waitForSelector("//*[@id='sM_8']");
    await page.click("//*[@id='sM_8']");

    await page.waitForTimeout(2000); 
})