import { test } from '@playwright/test';

test('loop 3', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    const products = page.locator(`//div[@class="item-box"]//div[@class='picture']`);
    for (let i = 0; i < await products.count(); i++) {
        await products.nth(i).click();
        await page.goBack();
        await page.waitForSelector(`//div[@class="item-box"]//div[@class='picture']`);
        console.log(`Clicked on product ${i + 1}`);
        if (await products.nth(i).isVisible()) {
            console.log(`Product ${i + 1} visible`);
        } else {
            console.log(`Product ${i + 1} NOT visible`);
        }
    }
})
