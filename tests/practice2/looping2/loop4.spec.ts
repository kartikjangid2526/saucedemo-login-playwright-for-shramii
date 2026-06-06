import { test, expect } from '@playwright/test';

test('loop listbox correctly', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');

    const listbox = page.locator("//div[@class='listbox']/ul/li");
    const count = await listbox.count();

    for (let index = 0; index < count; index++) {

        const item = listbox.nth(index);

        await expect(item).toBeVisible();
        console.log(`List item ${index + 1} is visible`);

        await item.click();
        console.log(`Clicked list item ${index + 1}`);

        await page.goBack();
    }
});