exports.AdminPage = class AdminPage {
    constructor(page) {
        this.page=page;
        this.numberRows="//div[@class='oxd-table-row oxd-table-row--with-border']";
        this.textRows='//body[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[2]/div[3]//div[1]/div[1]/div[2]/div[2]//div[.= "ESS" or .= "Admin"]';
        this.numberRows2="//div[@class='oxd-table-card']";
        this.button="//div[@role='columnheader']//span[@class='oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input']";
        this.checkbox="(//span[@class='oxd-checkbox-input oxd-checkbox-input--active --label-right oxd-checkbox-input'])[last()]";
        this.deleteButton="//button[normalize-space()='Delete Selected']";
        this.confirmDelete="//button[normalize-space()='Yes, Delete']";
        this.checkboxLast="(//div[@role='rowgroup']//div[2]//div[1])[last()]";
        this.usernameInput="//div[@class='oxd-input-group oxd-input-field-bottom-space']//input[@class='oxd-input oxd-input--active']";
        this.searchButton="//button[normalize-space()='Search']";
        this.resetButton="//button[normalize-space()='Reset']";
        this.userName="//div[@role='rowgroup']//div[2]";
    }
    async gotoAdminPage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers");
    }
    async verifyNumberRows(){
        return await this.page.locator(this.numberRows).count();
    }
    async verifyTextRows(){
        const text=await this.page.$$("//div[@role='rowgroup']//div//div[1]//div[3]//div[1]");
        let text2;
        for(let i=0; i<text.length;i++){
            return text2= await text[i].textContent();
        }
    }
    async recordFound(){
        let text =await this.page.locator("//span[contains(.,'Records Found')]").textContent();;
        let text2=text.replace("Records Found", "");
        let text3=text2.replace("(", "");
        let text4=text3.replace(")", "");
        let text5=text4.trim();
        let text6= parseInt(text5);
        return text6;
    }
    async numberOfRows(){
        return await this.page.locator(this.numberRows2).count();
    }
    async check(){
        await this.page.locator(this.button).click();
    }
    async username(){
        let text=await this.page.$$('//div[@class="oxd-table-body"]/div[@class="oxd-table-card"]//div[2]');
        let text2;
        let admin=[];
        for(let i=0;i<text.length;i++){
            text2=await text[i].textContent();
            if(text2==="Admin"){
                admin.push(text2);
            }
        }
        
        
        return admin.length
    }
    async lastCheckbox(){
        let text =await this.page.locator(this.checkboxLast);
        return text.textContent();
    }
    async checkLast(){
        await this.page.locator(this.checkbox).click();
    }
    async deleteClick(){
        await this.page.locator(this.deleteButton).click();
    }
    async confirmDel(){
        await this.page.locator(this.confirmDelete).click();
    }
    async lastCheckbox2(){
        let text =await this.page.locator(this.checkboxLast);
        return text.textContent();
    }
}