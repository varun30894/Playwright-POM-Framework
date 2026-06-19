import { test, expect } from '@playwright/test';
import { loginPage } from '../Pages/login';
import { homePage } from '../Pages/Homepage';
import { myAccountLogin } from '../Pages/myAccount_Login';
import { productDetails } from '../Pages/productDetails';

test("Product Details:", async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo/");

    const account = new myAccountLogin(page);
    await account.click_Lnk();

    const login = new loginPage(page);
    await login.click_action_login
        ('paresh@yopmail.com', 'Varun@308');

    const homepro = new homePage(page);
    await homepro.clickAction();

    const prodetail = new productDetails(page);

    await prodetail.selectProCheckBox();
    await prodetail.textBoxFirst("product great");
    await prodetail.dropdown("Blue (+$3.60)");
    await prodetail.textarea("Good product is good");
    await prodetail.uploadfile("D:\\Playwright\\locator playwright cheatsheet.pdf");
    await prodetail.datepicker("2026-06-20");
    await prodetail.qtytext("3");

    await page.waitForTimeout(5000);

});