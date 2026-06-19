export class productDetails {
    constructor(page) {
        this.page = page;
        this.productCheckbox = page.getByRole("checkbox", { name: 'Checkbox 4 (+$48.00)' });
        this.productTextbox = page.locator("//input[@id='input-option208']");
        this.productDropdown = page.locator("#input-option217");
        this.productTextarea = page.locator("#input-option209");
        this.productuploadBtn = page.locator("#button-upload222");
        this.productUploadfile = page.locator("input[type='file']");
        this.productDate = page.locator
            ("//div[@class='input-group date']/input[@id='input-option219']")
        this.productQty = page.locator("//input[@id='input-quantity']");
    }
    async selectProCheckBox() {
        await this.productCheckbox.check();
    }
    async textBoxFirst(textfirst) {
        await this.productTextbox.fill(textfirst);
    }
    async dropdown(value) {
        await this.productDropdown.selectOption({label:value});
    }
    async textarea(message) {
        await this.productTextarea.fill(message);
    }
    async uploadfile(file) {
        await this.productuploadBtn.click();
        await this.productUploadfile.setInputFiles(file);
    }
    async datepicker(date) {
        await this.productDate.fill(date);
    }
    async qtytext(qtext) {
        await this.productQty.fill(qtext);
    }
}