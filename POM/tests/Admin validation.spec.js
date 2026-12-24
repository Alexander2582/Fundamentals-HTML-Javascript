const { test, expect } = require('@playwright/test');
import {LoginPage} from '../pages/LoginPage.js';
import {HomePage} from '../pages/HomePage.js';
import{AdminPage} from '../pages/AdminPage.js';
test('test', async ({ page }) => {
    const login = new LoginPage(page);
    const home= new HomePage(page);
    const admin= new AdminPage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");
    
    await page.waitForTimeout(2000);
    await home.gotoHomePage();
    await page.waitForSelector("//button[@class='oxd-icon-button orangehrm-quick-launch-icon']");
    const verifyUrl=await home.verifyHomeUrl("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await expect(verifyUrl).toBeTruthy();
    const count=await home.verifyHomeNumber();
    expect(count).toBe(6);
    const count2=await home.buzzPostsNumber();
    
    await home.adminButton();
    await page.waitForTimeout(2000);
    await admin.gotoAdminPage();
    await page.waitForSelector("//div[@class='oxd-table-row oxd-table-row--with-border']");
    const count3=await admin.verifyNumberRows();
    expect(count3).toBeGreaterThan(0);
    const verifyText=await admin.verifyTextRows();
    expect(verifyText.includes("Admin") || verifyText.includes("ESS")).toBeTruthy();
    const count4=await admin.numberOfRows();
    const text=await admin.recordFound();
    console.log(count4);
    expect(count4===text).toBeTruthy();
    await admin.check();
    const adminCount=await admin.username();
    console.log(adminCount);
    const checkedBoxCount=text-adminCount;
    console.log("checkbox " +checkedBoxCount);
    
    await page.waitForTimeout(5000);
})