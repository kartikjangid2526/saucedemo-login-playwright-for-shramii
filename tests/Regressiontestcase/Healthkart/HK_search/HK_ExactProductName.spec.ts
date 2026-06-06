import { test, expect } from '@playwright/test';

test.describe('Healthkart - Exact Product Name Search', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.healthkart.com/');
    });

    test('should return exact product when searched by full product name', async ({ page }) => {
        const productName = 'MuscleBlaze Chocolate Peanut Butter, 1 kg, Crunchy';
        await page.locator(`//input[@id='searchInput']`).fill(productName);
        await page.keyboard.press('Enter');
        await page.waitForTimeout(3000); // Wait for search results to load

        // Use the provided XPath to locate the product
        const productLocator = page.locator('//*[@id="categoryLevel2_variantResultView__3qX5d"]/div[2]/div[2]/div/div/div/div/div/div/a/div');
        await expect(productLocator).toBeVisible();
        console.log('Product Visible:', await productLocator.isVisible());
    });

})