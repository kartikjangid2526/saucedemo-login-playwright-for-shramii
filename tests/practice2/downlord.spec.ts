import {test} from "@playwright/test";

test("downlord file", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/download")
    await page.waitForTimeout(2000);

})