export { test, expect } from '@playwright/test';

import { test, expect } from '@playwright/test';

test ("Wait for Pop Up", async ({ page }) => {
    await page .goto('https://www.lambdatest.com/selenium-playground/window-popup-modal-demo');
    await page.waitForTimeout(2000);
    console.log('Page URL:', page.url());
    const [newDindow] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//a[normalize-space()='Follow On Twitter']").click(),
    ]);
    console.log('New window URL:', newDindow.url());
})