import { test, expect } from '@playwright/test';

test('for-of loop example', async ({ page }) => {
  await page.goto('https://tutorialsninja.com/demo/');

  // get all buttons as array
  const buttons = await page.locator("//span[normalize-space()='Add to Cart']").all();

  for (const button of buttons) {
    await button.click(); // click each button
    const msg = page.locator("//div[@class='alert alert-success alert-dismissible']");
    await expect(msg).toBeVisible(); // verify message
    await msg.locator('button.close').click(); // close alert
    await expect(msg).toBeHidden();
  }
});
