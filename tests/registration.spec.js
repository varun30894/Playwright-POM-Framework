import { test, expect } from "playwright/test";
import { myAccount } from '../Pages/myAccount_Registration';
import { registrationPage } from '../Pages/registration';


test("Registration flow:", async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo");

    const myaccount = new myAccount(page);
    await myaccount.click_Lnk();
    const Registration = new registrationPage(page);
    await Registration.inputClick('Paresh','Gandhi',
        'Paresh@yopmail.com','1234567890','Varun@308','Varun@308');
    await expect(page).toHaveURL(/success/);
    await expect(page.locator("//div[@id='content']/h1")).toHaveText('Your Account Has Been Created!');
    
});