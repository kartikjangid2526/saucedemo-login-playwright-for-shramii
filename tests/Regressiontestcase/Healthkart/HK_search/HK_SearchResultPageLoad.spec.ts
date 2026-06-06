import { test, expect } from '@playwright/test';

test('Search Result Page loads properly', async ({ page }) => {
    // Navigate to the Healthkart homepage
    await page.goto('https://www.healthkart.com/');

    // Enter a search term and submit
    const searchTerm = 'MuscleBlaze';
    await page.fill(`//input[@id='searchInput']`, searchTerm);
    await page.press(`//input[@id='searchInput']`, 'Enter');
    await page.waitForTimeout(3000); // Wait for search results to load
     
    const searchResultsContainer = 'https://www.healthkart.com/search?txtQ=MuscleBlaze';
    // Assert that the search results container is visible
    await expect(page).toHaveURL(searchResultsContainer);
    

 });