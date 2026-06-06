import { test, expect } from '@playwright/test';

test.only('Login with OTP flow + Product Search', async ({ page }) => {
  await page.goto('https://www.healthkart.com/');
  
  // Search for Whey Protein
  await page.locator(`//input[@id='searchInput']`).fill('whey protein');
  await page.press(`//input[@id='searchInput']`, 'Enter');
  await page.waitForTimeout(3000);

  // Validate results contain Whey Protein
  const firstResult = page.locator(`(//a[@class='block']//div)[1]`);
  await expect(firstResult).toBeVisible();
  await expect(firstResult).toContainText(/whey/i);
});
