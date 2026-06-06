import { test } from "@playwright/test";

test('click on all checkboxes one by one', async ({ page }) => {
    await page.goto("https://checkboxes.bryanredd.com/?utm_source=chatgpt.com");

    // Step 1: Click the main toggle button to expand all nodes
    // await page.locator("//button[@title='Toggle']//*[name()='svg']").click();

    // Step 2: Get all checkbox spans inside li elements
    const checkboxes = page.locator("//input[@class='checkbox svelte-18ska6p']");

    // const total = await checkboxes.count();
    // console.log(`Total checkboxes: ${total}`);

    //for loop for index
    // Step 3: Loop and click each checkbox
    // for (let i = 0; i < total; i++) {
    //     await checkboxes.nth(i).click();
    //     console.log(`Clicked checkbox ${i + 1}`);
    // }

    // for...of for element
    for (const checkbox of await checkboxes.all()) {
        await checkbox.click();
        await page.waitForTimeout(2000);
    }
});
