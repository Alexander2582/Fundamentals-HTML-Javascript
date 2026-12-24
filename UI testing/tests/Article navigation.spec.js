import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://news.ycombinator.com/newest');
    await page.waitForTimeout(1500);
    
    
    let baseUrl="https://news.ycombinator.com/newest";   
    let locators=[];    
        for(let j=0;j<1;j++){
            let lines=await page.locator('//span[@class="titleline"]/a');
            let count=await lines.count();
            
            for(let i=0;i<count;i++){
                let url=await lines.nth(i);
                //let href=await .getAttribute('href');
                await url.click();
                let cardUrl=await page.url();
                expect(baseUrl!=cardUrl).toBeTruthy();
                await page.waitForLoadState('load');
                await page.goBack();
                await page.waitForTimeout(300);
                locators.push(url);
                if(locators.length>5){
                    break;
                }
                
                //expect(href).toBeFalsy(pageUrl);
            }
            //let line=await lines[j].textContent();
            //await page.click('//span[@class="titleline"]/a');
            //await page.waitForLoadState('load');
            //let links=await lines[j].getAttribute('href');
            
            //await page.expect(line===href).toBeTruthy();
            //await page.goBack();
            //await page.waitForTimeout(300);
        }
        
    await page.waitForTimeout(4000);

})