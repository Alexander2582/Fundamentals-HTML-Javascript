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
    await home.adminButton();

    await page.waitForTimeout(2000);
    await admin.gotoAdminPage();
    await page.waitForSelector("(//span[@class='oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input'])[last()]");
    let lastCheck=await admin.lastCheckbox();
    console.log(lastCheck);
    await admin.checkLast();
    await page.waitForSelector("//button[normalize-space()='Delete Selected']");
    await admin.deleteClick();
    await page.waitForSelector("//button[normalize-space()='Yes, Delete']");
    await admin.confirmDel();
    await page.waitForTimeout(3000);
    let lastCheck2=await admin.lastCheckbox2();
    console.log(lastCheck2);
    expect(lastCheck!=lastCheck2).toBeTruthy();
})