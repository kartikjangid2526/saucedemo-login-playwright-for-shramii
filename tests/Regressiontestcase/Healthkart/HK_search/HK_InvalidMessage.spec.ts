import { test, expect } from '@playwright/test';

test('HK Search Function - Invalid Search', async({page}) => {
    
        // 1. Go to the home page
        await page.goto('https://www.healthkart.com/');

        // 2. Enter an invalid or random keyword in the search bar
        const invalidKeyword = 'xyzqwertyabc';
        await page.fill(`//input[@id='searchInput']`, invalidKeyword);

        // 3. Click on the search button
        await page.press(`//input[@id='searchInput']`, 'Enter');

        // 4. Wait for search results to load
        await page.waitForTimeout(3000); // Adjust the timeout as necessary

        // 5. Assert that a proper “No results found” message appears
        const noResultsMessage = await page.locator('text=No results found').isVisible();
        expect(noResultsMessage).toBeTruthy();

        // 6. Assert that the page does not crash or display unrelated results
        const productResults = await page.locator('.product-listing, .product-card').count();
        expect(productResults).toBe(0);
    ;

});