import {test, expect} from '@playwright/test';

test("dropdown country", async ({page}) => {
    await page.goto("https://www.playwrightautomation.com/practice.html#section-dropdowns");
    await page.selectOption("//select[@id='country']", "India");
    await page.waitForTimeout(5000);
})