import { test, expect } from '@playwright/test';

test('Verify Pagination In Search Result', async ({ page }) => {
    
    // 1. Enter keyword: Whey Protein in the search bar.
    await page.goto('https://www.healthkart.com/');
    const searchInput = page.locator('#searchInput');
    await searchInput.click();
    await searchInput.fill('Whey Protein');

    // 2. Click the search button or press Enter.
    await page.keyboard.press('Enter');

    // 3. Scroll to the bottom of the search results page.
    await page.waitForTimeout(3000); // Wait for results to load
    await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
    });
    await page.waitForTimeout(2000); // Wait for any lazy-loaded content

    //  4. Verify that pagination is present.
    const pagination = page.locator(`//ul[@aria-label='Pagination']`);     
    console.log('Pagination is present in the search results.: ' + await pagination.isVisible());

   // 5. Click on the next page button. 
    const nextPageButton = page.locator(`//li[@class='next']`);
    await nextPageButton.click();
    await page.waitForTimeout(3000); // Wait for the next page to load

    // 6. click on the previous page button.
    const previousPageButton = page.locator(`//li[@class='previous']`);     
    await previousPageButton.click();
    await page.waitForTimeout(3000); // Wait for the previous page to load

});
