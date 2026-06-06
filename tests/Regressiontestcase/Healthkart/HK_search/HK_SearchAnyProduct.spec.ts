// Verify User enters any keyword and clicks on the search button if it is visible properly.

import { test, expect } from '@playwright/test';

test.only('has title', async ({ page }) => {
  await page.goto('https://www.healthkart.com/');
  const searchBox = page.locator(`//input[@id='searchInput']`);
  await expect(searchBox).toBeVisible();  
  const placeholderText = await searchBox.getAttribute('placeholder');
if (await searchBox.isVisible()) {
    expect(placeholderText).toBe('Search for products & brands...');
    console.log('Search box is visible and has the correct placeholder text:', placeholderText);
    await searchBox.click();
    await searchBox.fill('Protein Powder');
    await page.press('#searchInput', 'Enter'); // Simulate pressing Enter to search
    await page.waitForTimeout(2000);
} else {
    console.log('The search box is not visible.');
}
  }
);