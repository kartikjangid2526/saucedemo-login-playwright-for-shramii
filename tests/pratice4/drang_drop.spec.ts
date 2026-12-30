import{test } from '@playwright/test';

test('drag and drop test', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Static.html');
})