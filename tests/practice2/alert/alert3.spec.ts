import {test, expect} from '@playwright/test';

test("dilog alert", async ({page}) => {
    await page.goto("https://www.playwrightautomation.com/practice.html#section-alerts")
    page.once("dialog", async dialog=>{
        console.log(dialog.message());
        await dialog.accept();
    })
    await page.click("//button[@id='btn-alert']")
    await page.waitForTimeout(2000);
})