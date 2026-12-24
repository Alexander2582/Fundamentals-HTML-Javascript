exports.LeavePage = class LeavePage {
    constructor(page){
        this.page = page;
        this.dropDown="//div[@class='oxd-multiselect-wrapper']//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow']";
    }
    async gotoLeavePage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveList");
    }
    async showLeaveStatus(){
        await this.page.locator("//span[normalize-space()='Pending Approval']//i[@class='oxd-icon bi-x --clear']").click();
        for(let i=0;i<15;i++){
            await this.page.locator(this.dropDown).click();
            await this.page.keyboard.press('ArrowDown');
            await this.page.keyboard.press('Enter');
            await this.page.locator("//i[@class='oxd-icon bi-caret-up-fill oxd-select-text--arrow']").click();
        }
    }
    async verify(){
        let status=await this.page.$$("//div[@class='oxd-multiselect-chips-area']");
        let statuses;
        for(let i=0;i<status.length;i++){
            return statuses=await status[i].textContent();
            
        }
        
    }
}