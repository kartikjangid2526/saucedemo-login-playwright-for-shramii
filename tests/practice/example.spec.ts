import { test, expect } from '@playwright/test';

// test.only('has title', async ({ page }) => {
//   await page.goto('https://tutorialsninja.com/demo');
//   const headingVisible = page.getByRole('heading', { name: 'Featured' });
//   await expect(headingVisible).toBeVisible();
//   console.log("Heading is visible", await headingVisible.isVisible());
//   const banner = page.getByRole('banner');
//   await expect(banner).toBeVisible();
//   console.log("Banner is visible", await banner.count());
//   await page.waitForTimeout(2000)
// });

test('alert', async ({ page }) => {
  await page.goto("https://www.globalsqa.com/demo-site/select-dropdown-menu/#Select%20Country");
  const alloptions = page.locator('//div[@class="single_tab_div resp-tab-content resp-tab-content-active"]//p//select/option');
  const optionTexts = await alloptions.allTextContents();
  console.log("Total options in alert:", optionTexts.length);
  console.log("Dropdown options:", optionTexts);

const optionHandles = await alloptions.elementHandles();
for (const option of optionHandles) {
  const text = await option.textContent();
  console.log("Option text:", text);
  if (text === 'India') {;
    await page.selectOption('//div[@class="single_tab_div resp-tab-content resp-tab-content-active"]//p//select', 'India');
    break;
  }
}
await page.waitForTimeout(2000); // Wait for any potential changes after selection

})

