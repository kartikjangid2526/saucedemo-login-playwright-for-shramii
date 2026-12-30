import { test } from '@playwright/test';

test.describe("getbyrole2 test suite ", () => {
    test('opens Sauce Demo', async ({ page }) => {
        await page.goto('https://demoqa.com/buttons?utm_source=chatgpt.com');
        await page.getByRole('button', { name: "Right Click Me"}).click({button: 'right'});
        await page.waitForTimeout(10000);
    });
});