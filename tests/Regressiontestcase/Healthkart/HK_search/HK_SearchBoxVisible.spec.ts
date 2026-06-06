import { test, expect } from '@playwright/test';

test.only('has title', async ({ page }) => {
  await page.goto('https://www.healthkart.com/');
  const searchBox = page.locator(`//input[@id='searchInput']`);
  await expect(searchBox).toBeVisible();  
  const placeholderText = await searchBox.getAttribute('placeholder');
  expect(placeholderText).toBe('Search for products, brands and more');    
  console.log(placeholderText, 'Search box is visible and has the correct placeholder text');
  await page.waitForTimeout(2000);
});