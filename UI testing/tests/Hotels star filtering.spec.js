import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://be.hotels.com/Hotel-Search?adults=2&categorySearch=&d1=2025-10-20&d2=2025-10-22&destination=Londres%2C%20Angleterre%2C%20Royaume-Uni&endDate=2025-10-22&flexibility=7_DAY&latLong=51.50746%2C-0.127673&locale=fr_BE&pos=HCOM_BE&regionId=2114&rooms=1&semdtl=&siteid=300000017&sort=RECOMMENDED&startDate=2025-10-20&theme=&typeaheadCollationId=01acc6bf-37bb-4e8d-acc3-9c8dbd6ec145&useRewards=false&userIntent=');
    await page.click('//button[@id="onetrust-accept-btn-handler"]');
    await page.waitForTimeout(1000);
    await page.click("//button[@id='sort-filter-sort-pill-sort']");
    await page.waitForTimeout(1000);
    await page.click("//button[contains(@aria-labelledby,'PRICE_HIGH_TO_LOW')]");
    await page.waitForTimeout(3000);

    let stars=await page.locator("//div[@class='uitk-rating']");
    let count=await stars.count();
    let tenStars=[];
    for(let i=0;i<count;i++){
        let star=await stars.nth(i).textContent();
        let star2=star.replace("Catégorie", "");
        let star3=star2.replace("sur", "");
        let star4=star3.replace("d’hébergement", "");
        let star5=star4.trim();
        let star6=parseInt(star5);
        tenStars.push(star6);
        if(tenStars.length>10){
            break;
        }
    }
    console.log(tenStars);
    let twoStars=[];
    for(let i=0;i<tenStars.length;i++){
        if(tenStars[i]<=2){
            twoStars.push(tenStars);
        }
    }
    console.log(twoStars.length);
})