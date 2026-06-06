import { test, expect } from '@playwright/test';

test('Search Multiple Employees using Loop', async ({ page }) => {
    // Login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    // PIM menu pe jao
    await page.click('text=PIM');

    // Different search terms try karo using loop
    const searchNames = ['A', 'B', 'C', 'D', 'E'];

    for (let i = 0; i < searchNames.length; i++) {
        console.log(`Searching for employees with letter: ${searchNames[i]}`);

        // Employee name field clear karo aur new value daalo
        await page.fill('input[placeholder="Type for hints..."]', searchNames[i]);

        // Search button click karo
        await page.click('button[type="submit"]');

        // Results verify karo
        await page.waitForTimeout(2000);

        // Check karo koi result hai ya nahi
        const results = await page.locator('.oxd-table-card');
        if (await results.count() > 0) {
            console.log(`✓ Found ${await results.count()} employees with letter ${searchNames[i]}`);
        } else {
            console.log(`✗ No employees found with letter ${searchNames[i]}`);
        }

        // Thoda wait karo next search se pehle
        await page.waitForTimeout(1000);
    }
});