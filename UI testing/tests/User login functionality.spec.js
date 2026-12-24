import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');
  let logIn= await page.locator('#login2')
  await logIn.click();
  let username= await page.locator('#loginusername');
  let password= await page.locator('#loginpassword');
  await username.fill('Alex2582');
  await password.fill('Football1234');
  let login= await page.locator("button[onclick='logIn()']");
  await login.click();
  let logout= await page.locator('#logout2');
  await expect(logout).toBeVisible();








  await page.waitForTimeout(5000);
});