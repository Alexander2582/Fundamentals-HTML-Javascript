import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  page.setDefaultTimeout(60000);
  await page.goto('https://preview.colorlib.com/theme/bootstrap/multiselect-14/');

  await page.click("//span[contains(text(), 'Select States')]");
  let li=await page.$$("//li");
  
  for(let i=0;i<li.length;i++){
    let states=await li[i].textContent();
    console.log(states);
    if(states.startsWith("A") || states.startsWith("D")){
        await li[i].click();
    }
  }

  await page.waitForTimeout(5000);
})