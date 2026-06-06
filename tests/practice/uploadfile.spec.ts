import { test, expect } from '@playwright/test';

test('upload file', async ({ page }) => {
    await page.goto("https://www.lambdatest.com/selenium-playground/upload-file-demo")
    await page.setInputFiles('//input[@id="file"]',["C:/Users/LENOVO/Downloads/ChatGPT Image Jun 22, 2025, 09_16_26 AM.png"])
    await page.waitForTimeout(2000);
    
})