export class myAccountLogin {
    constructor(page) {
        this.page = page;
        this.myAccount_Lnk = page.locator("//li[@class='dropdown']/a[@title='My Account']");
        this.login_Lnk = page.locator
            ("//ul[@class='dropdown-menu dropdown-menu-right']/li[2]//a[text()='Login']");

    }

    async click_Lnk() {
        await this.myAccount_Lnk.click();
        await this.login_Lnk.click();
    }

}
//module.exports={myAccount};
