import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://stepik.org/catalog');
    let hours=await page.$$("//span[contains(@class,'course-card__widget')]//span[contains(text(),'ч')]");
    let count=0;
    for(let i=0;i<hours.length;i++){
        let hour=await hours[i].textContent();
        let number=await hour.replace('ч', '');
        let number2=await number.trim();
        let number3=parseInt(number2);
        count=count+number3;
    }
    console.log(count);
})