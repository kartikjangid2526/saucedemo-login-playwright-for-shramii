import { test, expect } from '@playwright/test';

test('check the elements is checked or unchecked', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkbox1 = page.locator('input[type="checkbox"]').nth(0);
  await checkbox1.check();
  await expect(checkbox1).toBeChecked();

  const checkbox2 = page.locator('input[type="checkbox"]').nth(1);
  await checkbox2.uncheck();
 await expect(checkbox2).not.toBeChecked();
  await page.waitForTimeout(2000);
});
