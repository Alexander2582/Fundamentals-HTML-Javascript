import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://be.hotels.com/Hotel-Search?adults=2&categorySearch=&d1=2025-10-20&d2=2025-10-22&destination=Londres%2C%20Angleterre%2C%20Royaume-Uni&endDate=2025-10-22&flexibility=7_DAY&latLong=51.50746%2C-0.127673&locale=fr_BE&pos=HCOM_BE&regionId=2114&rooms=1&semdtl=&siteid=300000017&sort=RECOMMENDED&startDate=2025-10-20&theme=&typeaheadCollationId=01acc6bf-37bb-4e8d-acc3-9c8dbd6ec145&useRewards=false&userIntent=');
    await page.click('//button[@id="onetrust-accept-btn-handler"]');
    await page.waitForTimeout(8000);
    

    let url1=await page.url();
    let page2=await page.locator("//div[@class='uitk-text uitk-type-200 uitk-type-medium uitk-text-default-theme']//*[name()='svg']");
    await page2.click();
    const newPage = await page.waitForEvent('popup'); 
        await newPage.waitForLoadState(); 
        
        const newUrl = newPage.url();
        console.log('Current URL:', newUrl); 
    expect(url1!=newUrl).toBeTruthy();
})