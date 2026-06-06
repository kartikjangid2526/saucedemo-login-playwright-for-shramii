import { test, expect } from '@playwright/test';

test.describe('Healthkart Search - Brand Name', () => {
    test('should display results when searching with a valid brand name', async ({ page }) => {
        await page.goto('https://www.healthkart.com/');
        await page.locator(`//input[@id='searchInput']`).fill('MuscleBlaze');
        await page.keyboard.press('Enter');
        await page.waitForTimeout(3000); // Wait for search results to load
        await expect(page.locator(`//span[normalize-space()='muscleblaze']`)).toBeVisible();
        const results = await page.locator(`//span[normalize-space()='muscleblaze']`).allTextContents();
        console.log('Search Results:', results);
    }); 

    test('should show no results for an invalid brand name', async ({ page }) => {
        await page.goto('https://www.healthkart.com/');
        await page.locator(`//input[@id='searchInput']`).fill('NonExistentBrandXYZ');
        await page.keyboard.press('Enter');
        await expect(page.locator(`//p[@class='categoryLevel2_search-instead-p__bZObP']`)).toBeVisible();
    });
  
});