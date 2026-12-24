import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://www.tpilet.ee/en/');
    
    let date= await page.locator('//*[@id="departureDateInput"]')
    
    
    let days=["20.08.2025", "21.08.2025", "22.08.2025", "23.08.2025", "24.08.2025" ];
    let randomIndex=Math.floor(Math.random()*days.length);
    let randomDays=days[randomIndex];
    
    await date.fill(randomDays);


    await page.waitForTimeout(3000);
})