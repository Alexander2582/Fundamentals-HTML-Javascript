const { test, expect } = require('@playwright/test');
import {LoginPage} from '../pages/LoginPage.js';

test('test', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login("Admin", "admin123");
    await page.waitForTimeout(2000);
});