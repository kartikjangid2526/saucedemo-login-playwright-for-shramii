import { test, expect } from '@playwright/test';

test('Logout flow on TutorialsNinja', async ({ page }) => {
    // Go to the website
    await page.goto('http://tutorialsninja.com/demo');
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(2000);

    // Click on "My Account"
    await page.locator('//span[normalize-space()="My Account"]').click();
    await page.waitForTimeout(2000);

    // Click on "Login"
    await page.locator("//a[normalize-space()='Login']").click();
    await page.waitForTimeout(2000);

    // Fill in email and password
    await page.fill("//input[@id='input-email']", 'kartikjangid2526s@gmail.com');
    await page.waitForTimeout(2000);
    await page.fill("//input[@id='input-password']", 'kartik@123');
    await page.waitForTimeout(2000);

    // Click Login
    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(2000);

    // Click on "My Account" again
    await page.locator('//span[normalize-space()="My Account"]').click();
    await page.waitForTimeout(2000);

    // Click on "Logout"
    await page.locator("//ul//a[normalize-space()='Logout']").click();
    await page.waitForTimeout(2000);

    // Click on "Continue"
    await page.locator("//a[normalize-space()='Continue']").click();
    await page.waitForTimeout(2000);

    // Refresh the page
    await page.reload();
    await page.waitForTimeout(2000);

   
});