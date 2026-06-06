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

    // Fill registration form
    await page.locator("//input[@id='input-firstname']").fill('kartik');
    await page.locator("//input[@id='input-lastname']").fill('jangid');
    const uniqueEmail = `kartikjangid${Date.now()}@gmail.com`;
    await page.locator("//input[@id='input-email']").fill(uniqueEmail);
    await page.locator("(//input[@id='input-telephone'])[1]").fill('9557835619');
    await page.locator("//input[@id='input-password']").fill('kartik@123');
    await page.locator("//input[@id='input-confirm']").fill('kartik@123');

    // Click Yes for newsletter
    await page.locator("//label[normalize-space()='Yes']").click();

    // Agree to terms and submit
    await page.locator("//input[@name='agree']").check();
    await page.locator("//input[@value='Continue']").click();
    await page.waitForLoadState('load');

    // Click final Continue button
    await page.locator("//a[normalize-space()='Continue']").click();
    await page.waitForLoadState('load');

    // Optionally, add an assertion to verify registration success
    await expect(page).toHaveURL(/route=account\/account/);
});