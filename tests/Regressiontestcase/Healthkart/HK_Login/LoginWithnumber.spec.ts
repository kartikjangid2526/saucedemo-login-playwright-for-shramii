import { test, expect } from '@playwright/test';

test.only('Login with OTP flow', async ({ page }) => {
    await page.goto('https://www.healthkart.com/');
    await page.locator(`//button[normalize-space()='Login']`).click();
    await page.waitForLoadState();
    
    await page.locator(`//input[@placeholder="Enter your phone number"]`).fill('9876543210');
    await page.waitForTimeout(2000);
    
    await page.locator(`//button[text()='Get OTP']`).click();
    await page.waitForTimeout(2000); // wait for OTP field to load

    // ---- OTP Fill Logic Start ----
    await page.locator(`//input[@placeholder='Enter OTP']`).fill('123456');
    await page.waitForTimeout(1000);

    await page.locator(`//button[text()='Verify']`).click();
    await page.waitForTimeout(3000);
    // ---- OTP Fill Logic End ----

    // Final verification (optional)
    
});
