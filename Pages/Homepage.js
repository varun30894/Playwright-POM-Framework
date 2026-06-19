export class homePage {
    constructor(page) {
        this.page = page;
        this.logoClick = page.locator("//div[@id='logo']/h1/a");
        this.productLnk = page.locator
            ("//div[@class='caption']/h4//a[contains(text(),'Apple Cinema')]");

    }
    async clickAction(){
        await this.logoClick.click();
        await this.productLnk.click();
    }
}