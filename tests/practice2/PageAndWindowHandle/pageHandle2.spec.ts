import {test, expect} from '@playwright/test';

test("page and window handle", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
    const[new_page]= await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[normalize-space()='Google+']`).click()
    ])
    await new_page.locator(`//a[normalize-space()='see this post']`).click();
    await new_page.waitForTimeout(2000);
})