import { test, expect } from '@playwright/test';

test('Register functionality on tutorialsninja.com', async ({ page }) => {
    await page.goto('http://tutorialsninja.com/demo');
    await page.waitForLoadState('load');
    await page.setViewportSize({ width: 1920, height: 1080 });

    // Click on My Account
    await page.locator('//span[normalize-space()="My Account"]').click();
    await page.waitForLoadState('load');

    // Click on Register
    await page.locator("//a[normalize-space()='Register']").click();
    await page.waitForLoadState('load');

    // Agree to terms and submit
    await page.locator("//input[@name='agree']").check();
    await page.locator("//input[@value='Continue']").click();
    await page.waitForLoadState('load');

    // Click final Continue button
    await page.locator("//a[normalize-space()='Continue']").click();
    await page.waitForLoadState('load');

});