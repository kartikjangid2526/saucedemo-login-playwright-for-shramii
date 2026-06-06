import {test } from '@playwright/test';

test('pres key alert', async ({page})=>{
    await page.goto('https://practice.expandtesting.com/dropdown')
    await page.selectOption('//select[@id="country"]', 'India')
    await page.click('//select[@id="country"]',{button:"right"})
    await page.waitForTimeout(5000);
})