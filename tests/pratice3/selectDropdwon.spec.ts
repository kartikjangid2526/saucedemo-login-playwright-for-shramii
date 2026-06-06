import {test, expect} from '@playwright/test';

test('check the elements is checked or unchecked', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/dropdown')
    await page.selectOption(`//select[@id='country']`,'Brazil')
    await page.waitForTimeout(2000);
    const option = await page.locator(`//select[@id='country']/option[@value='Brazil']`);
    await expect(option).toBeVisible();
    
})