import {test} from '@playwright/test'

test('DatePicker Component',async ({page})=>
{
    await page.goto("https://jqueryui.com/");
    await page.getByText("Datepicker").click();

    const frameElement = await page.frameLocator("//iFrame[@class='demo-frame']");
    await frameElement.locator("#datepicker").click();

    const monthName = "October";
    const yearName = "1994";
    const dateName = "18";

    while(true)
    {
        let monthText = await frameElement.locator("//*[@id='ui-datepicker-div']/div/div/span[1]").textContent();
        let yearText = await frameElement.locator("//*[@id='ui-datepicker-div']/div/div/span[2]").textContent();

        if(monthText===monthName && yearText===yearName)
        {
            break;
        }
        else
        {
            await frameElement.locator("//*[@id='ui-datepicker-div']/div/a[1]/span").click();
        }
    }
    
    let allDates = await frameElement.locator("//table[@class='ui-datepicker-calendar']//a").all();

    for(let date of allDates)
    {
        let dateText = await date.textContent();

        if(dateText===dateName)
        {
            await date.click();
            break;
        }
    }

    await page.waitForTimeout(10000);
});