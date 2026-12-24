import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  page.setDefaultTimeout(60000);
  await page.goto('https://www.ldoceonline.com/dictionary/buy-into');
  //await page.click("//button[contains(text(), 'I Accept')]")

  await page.click("//i[contains(@class, 'dropdown')]");
  let languages= await page.locator("//a[contains(text(), 'English - Japanese')]");
  let language= await languages.textContent();
  await languages.click();
  console.log("language: "+language);
  await page.waitForSelector('//span[@class="text res_hos"]');
  let search= await page.locator('//span[@class="text res_hos"]');
  let search2=await search.textContent();
  console.log("search: "+search2);
  await expect(search2===language).toBeTruthy();
})