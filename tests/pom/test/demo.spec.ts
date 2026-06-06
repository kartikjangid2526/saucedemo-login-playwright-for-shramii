import { test, expect } from '@playwright/test';
import loginData from '../test-data/loginData.json';

test('search product', async ({ page }) => {
  // 1. Navigate to the URL and wait for the network to be idle
  await page.goto('https://automationexercise.com/');

  // 2. Click on the Login link (Clean CSS selector)
  await page.locator('//a[href="/login"]').click();

  // 3. Fill in login credentials
  await page.locator("//input[data-qa='login-email']").fill(loginData.validUser.email);
  await page.locator("//input[data-qa='login-password']").fill(loginData.validUser.password);

  // 4. Click the login button
  await page.locator('//button[data-qa="login-button"]').click();

  // 5. Verify the "Logged in as" text is visible (Using Playwright's built-in locator)
  const loggedInUser = page.locator('a:has-text("Logged in as")');
  await expect(loggedInUser).toBeVisible({ timeout: 7000 }); 
});