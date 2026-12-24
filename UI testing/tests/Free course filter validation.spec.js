import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://stepik.org/catalog');
    await page.waitForTimeout(1000);
    await page.click("//span[contains(text(),'Бесплатные')]");
    await page.waitForTimeout(1000);
    await page.click("//button[@class='button_with-loader search-form__submit']");
    await page.waitForTimeout(2000);
})