import {test} from "@playwright/test";

test('SelectCheckboxs by looping one by one', async ({page}) => {
    await page.goto('https://demoqa.com/checkbox')
    await page.waitForTimeout(1000);
    await page.click(`//button[@title='Toggle']//*[name()='svg']`)
    await page.waitForTimeout(2000);
    const totalCheckboxes = page.locator(`//span[@class="rct-checkbox"]`)

    // for loop
    for (let i = 1; i < 4; i++) {  // i=1 se start (2nd checkbox)
        await totalCheckboxes.nth(i).click();
        console.log(`Clicked checkbox ${i + 1}`);
        await page.waitForTimeout(2000);  // 2 second wait
    }
})