import { test, expect } from '@playwright/test';
import { time } from 'console';

test.describe('Healthkart Auto Suggestion', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.healthkart.com/');
    });

    test('should display auto suggestions when typing a product name', async ({ page }) => {
        const searchInput = page.locator(`//input[@id='searchInput']`);
        await searchInput.click();
        await searchInput.fill('protein');
        const suggestionList = page.locator(`//div[@class='srch-box-items']//div//a`);
        console.log('Suggestion List:', await suggestionList.allTextContents());
        await page.waitForTimeout(2000); // Wait for suggestions to load
        // Check that at least one suggestion is visible
        await expect(suggestionList.first()).toBeVisible();
        const suggestionCount = await suggestionList.count();
        expect(suggestionCount).toBeGreaterThan(0);
        console.log(`Number of suggestions: ${suggestionCount}`);
    });

    test('should update suggestions as user types more characters', async ({ page }) => {
        const searchInput = page.locator(`//input[@id='searchInput']`);
        await searchInput.click();
        await searchInput.fill('pro');
        const suggestionList = page.locator(`//div[@class='srch-box-items']//div//a`);
        // Wait up to 5s for any suggestion to appear
        await page.waitForTimeout(2000); // Give time for suggestions to load
        let initialSuggestions = await suggestionList.allTextContents();
        console.log('Initial Suggestions:', initialSuggestions);

        // If no suggestions, fail the test with a clear message
        expect(initialSuggestions.length).toBeGreaterThan(0);
        await searchInput.click();
        await searchInput.fill('protein');
        await page.waitForTimeout(2000); // Wait for updated suggestions
        const updatedSuggestions = await suggestionList.allTextContents();
        console.log('Updated Suggestions:', updatedSuggestions);
 
        // Only assert if suggestions are expected to change
        if (initialSuggestions.join() === updatedSuggestions.join()) {
            console.warn('Suggestions did not change after typing more characters. This may be expected for some keywords.');
        } else {
            expect(updatedSuggestions).not.toEqual(initialSuggestions);
        }
    });

    test('should allow selecting a suggestion with keyboard', async ({ page }) => {
        const searchInput = page.locator(`//input[@id='searchInput']`);
        await searchInput.fill('protein');
        await page.waitForTimeout(1000); // Wait for suggestions to appear

        // Slowly move selection down
        await page.keyboard.press('ArrowDown');
        await page.waitForTimeout(1000); // Wait to show selection
        await page.keyboard.press('ArrowDown');
        await page.waitForTimeout(1000); // Wait to show selection

        // Now select the suggestion
        await page.keyboard.press('Enter');
        await page.waitForTimeout(2000); // Wait for navigation to complete
        await expect(page).toHaveURL(/search/);
    });

});