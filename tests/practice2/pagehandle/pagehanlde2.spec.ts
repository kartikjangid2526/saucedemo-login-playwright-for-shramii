import { test, expect } from '@playwright/test';

test('Verify new tab handling and alert popup', async ({ page }) => {
  await page.goto('https://demoqa.com/links');

  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('#simpleLink').click()
  ]);

  await newPage.waitForLoadState('domcontentloaded');

  // Get all category texts
  const categoryTexts = await newPage
    .locator("//div[contains(@class,'category-cards')]//h5")
    .allTextContents();

  console.log(categoryTexts);

  
});
