import {test} from '@playwright/test';

test('Screenshots1', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');
    await page.screenshot({ path: 'tests/practice/screenshots1.png' });
    await page.click('//a[@href="https://www.tricentis.com/speed/"]');
    await page.screenshot({ path: 'tests/practice/screenshots2.png' });
})