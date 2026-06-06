import {test} from '@playwright/test';

test('get by role locator', async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator(`//a[normalize-space()='$25 Virtual Gift Card']`).click();
    // page.waitForTimeout(2000);

            
})