import { test, expect } from '@playwright/test';

test('drag and drop test', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Static.html');
    const s = await page.locator("//img[@id='angular']")
    const t = await page.locator("//div[@id='droparea']")

    await s.dragTo(t);



    // const source = frame.locator('//img[@alt="The peaks of High Tatras"]');
    // const target = frame.locator('//div[@id="trash"]');

    // await source.dragTo(target);


});