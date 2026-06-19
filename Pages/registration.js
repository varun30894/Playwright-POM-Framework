export class registrationPage {
    constructor(page) {
        this.page = page;
        this.firstName = page.getByRole('textbox', { name: 'First Name' });
        this.lastName = page.getByRole('textbox', { name: "Last Name" });
        this.eMail = page.getByRole('textbox', { name: "E-Mail" });
        this.telePhone = page.getByRole('textbox', { name: "Telephone" });
        this.password = page.getByRole('textbox', { name: '* Password', exact: true });
        this.passwordConfm = page.getByRole('textbox', { name: '* Password Confirm' });
        this.privacyPolicy = page.locator("//input[@name='agree']");
        this.continueBtn = page.getByRole('button', { name: 'Continue' });
    }
    async inputClick(firstname, lastname, email, telephone, password, passwordcfn) {
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.eMail.fill(email);
        await this.telePhone.fill(telephone);
        await this.password.fill(password);
        await this.passwordConfm.fill(passwordcfn);
        await this.privacyPolicy.check();
        await this.continueBtn.click();
    }
}
//module.exports = { registrationPage };
