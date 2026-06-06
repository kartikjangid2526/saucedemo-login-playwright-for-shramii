import { test, expect } from '@playwright/test';

test('HK Search Function - Invalid Search', async({page}) => {
    
        // 1. Go to the home page
    await page.goto('https://www.healthkart.com/');
    await page.locator(`//span[@class='fnt-sz10 total-count']`).click();
    const start = Date.now();
    await page.reload();
    const duration = Date.now() - start;
    console.log(`Page reload took ${duration} ms`);
    expect(duration).toBeLessThanOrEqual(5000);
    

});