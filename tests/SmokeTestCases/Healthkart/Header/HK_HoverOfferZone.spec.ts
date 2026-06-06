import { test, expect } from '@playwright/test';

test.only('Login with OTP flow', async ({ page }) => {
    await page.goto('https://www.healthkart.com/');
    await page.locator(`//a[normalize-space()='Offer Zone']`).hover();
    await page.waitForTimeout(2000); // Wait for the hover effect to take place
    const categories = await page.locator(`//div[@class='sales-item-container']/a`).allTextContents()
    console.log('Number of categories:', categories.length); // Ensure the categories are loaded
    console.log('Shop By Category:', categories);
    await page.waitForTimeout(2000); // Wait to observe the categories    
}); 