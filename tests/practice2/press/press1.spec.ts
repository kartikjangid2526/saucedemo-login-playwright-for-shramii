import {test, expect} from '@playwright/test';

test("press", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/key_presses");
    await page.press("//input[@id='target']","a");
    await page.waitForTimeout(2000);
})
