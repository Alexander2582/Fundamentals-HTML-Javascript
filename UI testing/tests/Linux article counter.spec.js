import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://news.ycombinator.com/');
    let count2=0;
    for(let i=0;i<4;i++){
        let lines2=await page.$$('//span[@class="titleline"]');
        for(let j=0;j<lines2.length;j++){
            let line=await lines2[j].textContent();
            if(line.includes("Linux")){
                count2++;
                
            }
        }
        await page.waitForTimeout(2000);
        await page.click("//a[text()='More']");
        await page.waitForTimeout(2000);
    }
    console.log("count "+count2);
    await page.waitForTimeout(3000);
})
