import { test } from '@playwright/test';

test('iframe proper handling', async ({ page }) => {

  await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');

  // Step 1: outer iframe
  
  const innerFrame = page.frameLocator('id="frm3"');

  // Step 3: actual input
  await innerFrame.locator("//select[@id='selectnav2']").selectOption('Home');

  await page.waitForTimeout(5000);
});
