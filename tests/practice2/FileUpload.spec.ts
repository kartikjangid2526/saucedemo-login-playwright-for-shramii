import {test} from "@playwright/test";

test("FILEUPLORD", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='file-upload']").setInputFiles("C://Users//LENOVO//Downloads//WhatsApp Image 2024-11-26 at 09.01.02_46bb4a3c.jpg")
    await page.waitForTimeout(2000);
})