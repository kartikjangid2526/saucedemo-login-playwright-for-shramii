import {test} from "@playwright/test";

test("selectAllColour", async ({page}) => {
    await page.goto("https://www.ironspider.ca/forms/checkradio.htm#radio")
    await page.waitForTimeout(2000);
    const colors = page.locator("//input[@name='color']")
    for (const color of await colors.all()) {
          await color.click()
        await page.waitForTimeout(2000);
    }
})