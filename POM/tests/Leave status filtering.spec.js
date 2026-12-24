const { test, expect } = require('@playwright/test');
import {LoginPage} from '../pages/LoginPage.js';
import {HomePage} from '../pages/HomePage.js';
import{LeavePage} from '../pages/LeavePage.js';
test('test', async ({ page }) => {
    const login = new LoginPage(page);
    const home= new HomePage(page);
    const leave= new LeavePage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");
    
    await page.waitForTimeout(2000);
    await home.gotoHomePage();
    await home.leaveButton();

    await page.waitForTimeout(2000);
    await leave.gotoLeavePage();
    await page.waitForSelector("//div[@class='oxd-multiselect-wrapper']//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow']");
    await leave.showLeaveStatus();
    await page.waitForTimeout(1000);
    let verification= await leave.verify();
    expect(verification.includes("Rejected", "Cancelled", "Pending", "Approval", "Scheduled", "Taken")).toBeTruthy();
    
    
    
    
    await page.waitForTimeout(3000);
})