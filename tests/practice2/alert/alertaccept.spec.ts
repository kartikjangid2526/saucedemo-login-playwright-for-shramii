import {test} from "@playwright/test";

test("alert accept", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    await page.waitForTimeout(2000);
    page.once("dialog", async dialog => {
        console.log(dialog.message())
        await dialog.accept();
    })
    await page.locator("//button[normalize-space()='Click for JS Alert']").click()
    await page.waitForTimeout(2000);
    page.once("dialog", async dialog => {
        console.log(dialog.message())
        await dialog.dismiss();
    })
    await page.locator("//button[normalize-space()='Click for JS Confirm']").click()
    await page.waitForTimeout(2000);
})