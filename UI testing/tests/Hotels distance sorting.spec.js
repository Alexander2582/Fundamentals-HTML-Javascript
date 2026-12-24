import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://be.hotels.com/Hotel-Search?adults=2&categorySearch=&d1=2025-10-20&d2=2025-10-22&destination=Londres%2C%20Angleterre%2C%20Royaume-Uni&endDate=2025-10-22&flexibility=7_DAY&latLong=51.50746%2C-0.127673&locale=fr_BE&pos=HCOM_BE&regionId=2114&rooms=1&semdtl=&siteid=300000017&sort=RECOMMENDED&startDate=2025-10-20&theme=&typeaheadCollationId=01acc6bf-37bb-4e8d-acc3-9c8dbd6ec145&useRewards=false&userIntent=');
    await page.click('//button[@id="onetrust-accept-btn-handler"]');
    await page.waitForTimeout(1000);
    await page.click("//button[@id='sort-filter-sort-pill-sort']");
    await page.waitForTimeout(1000);
    await page.click("//button[@aria-labelledby='sort-filter-sort-pill-option-sort-DISTANCE']");
    await page.waitForTimeout(3000);

    let distanceLocator=await page.locator("//div[contains(text(),'km du centre-ville')]");
    let count=await distanceLocator.count();
    
    let fiveDistances=[];
    for(let i=0;i<count;i++){
        let distances=await distanceLocator.nth(i).textContent();
        let distances2=distances.replace("À", "")
        let distances3=distances2.replace("km du centre-ville", "");
        let distances4=distances3.trim();
        fiveDistances.push(distances4);
        if(fiveDistances>5){
            break;
        }
    }
    let flag=true;
    for(let i=0;i<fiveDistances.length;i++){
        let current=fiveDistances[i];
        let prev=fiveDistances[i+1];
        if(current>prev){
            flag=false;
        }
    }
    console.log(fiveDistances);
    expect(flag).toBeTruthy();
})