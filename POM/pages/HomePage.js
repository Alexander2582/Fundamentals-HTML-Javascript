exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page;
        this.usernameInput = '//input[@name="username"]';
        this.passwordInput = '//input[@name="password"]';
        this.loginButton = "button";
        this.launchCard="//button[@class='oxd-icon-button orangehrm-quick-launch-icon']";
        this.buzzPosts="//div[@class='oxd-grid-item oxd-grid-item--gutters orangehrm-buzz-widget-card']";
        this.button="//a[@class='oxd-main-menu-item active']";
        this.button2="//aside[@class='oxd-sidepanel']//li[3]";
    }
    async gotoHomePage() {
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    }
    async verifyHomeUrl(url){
        return await url==="https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index";
    }
    async verifyHomeNumber(){
        return await this.page.locator(this.launchCard).count();
    }
    async buzzPostsNumber(){
        return await this.page.locator(this.buzzPosts).count();
    }
    async adminButton(){
        await this.page.locator(this.button).click();
    }
    async leaveButton(){
        await this.page.locator(this.button2).click();
    }
}
