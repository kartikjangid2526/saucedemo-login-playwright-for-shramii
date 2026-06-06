import {expect, test} from "@playwright/test";

test("toHaveValue", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/inputs")
    await page.waitForTimeout(2000);
    await page.fill("//input[@type='number']","1234")
    await page.waitForTimeout(2000);
    await expect(page.locator("//input[@type='number']")).toHaveValue('1234')

})