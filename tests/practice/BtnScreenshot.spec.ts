import {test, expect} from '@playwright/test';

test('BtnScreenshot', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await page.screenshot({ path: 'tests/practice/btnscreenshot1.png' });
    await page.locator("//ul[@class='top-menu']//a[normalize-space()='Computers']").screenshot({ path: 'tests/practice/btnscreenshot2.png' });
})