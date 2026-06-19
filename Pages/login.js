export class loginPage {
    constructor(page) {
        this.page = page;
        this.login_emailAddress = page.locator("//input[@id='input-email']");
        this.login_password = page.locator("//input[@id='input-password']");
        this.login_btn = page.locator("//input[@class='btn btn-primary']");
    }

    async click_action_login(email, password) {
        await this.login_emailAddress.fill(email);
        await this.login_password.fill(password);
        await this.login_btn.click();

    }
}