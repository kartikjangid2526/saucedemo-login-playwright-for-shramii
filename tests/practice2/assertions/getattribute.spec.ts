import {expect, test} from "@playwright/test";

test("getattribute", async ({page}) => {
    await page.goto(`https://the-internet.herokuapp.com/login`)
    await page.waitForTimeout(2000);
    const Username = page.locator("//input[@id='username']")
    await expect(Username).toHaveAttribute("type","text")
    await expect(Username).toHaveAttribute("id","username")
    console.log("get attribute text done");
    await page.waitForTimeout(2000);
})