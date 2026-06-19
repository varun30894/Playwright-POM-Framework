import { test, expect } from '@playwright/test';
import { loginPage } from '../Pages/login';
import { myAccountLogin } from '../Pages/myAccount_Login';

test("Login User Verify :", async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo")

    const account = new myAccountLogin(page);
    await account.click_Lnk();
    const login = new loginPage(page);
    await login.click_action_login(
        'paresh@yopmail.com', 'Varun@308'
    );
    await expect(page).toHaveURL(/account/);

})