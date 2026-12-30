import {test, expect} from '@playwright/test';

test("press enter", async ({page}) => {
    await page.goto("https://www.amazon.in/");
    await page.fill("//input[@id='twotabsearchtextbox']","iphone");
    await page.press("//input[@id='twotabsearchtextbox']","Enter");
    await page.waitForTimeout(2000);
})