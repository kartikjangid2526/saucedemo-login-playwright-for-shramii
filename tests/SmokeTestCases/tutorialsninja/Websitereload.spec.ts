import { test, expect } from '@playwright/test';

test('Website reload time should be under 10 seconds', async ({ page }) => {
    // Step 1: Go to the website
    await page.goto('http://tutorialsninja.com/demo');
    await page.setViewportSize({ width: 1920, height: 1080 });

    // Step 2: Start timer and reload
    const startTime = Date.now();
    await page.reload();
    const endTime = Date.now();

    // Step 3: Calculate reload time
    const reloadTime = (endTime - startTime) / 1000;

    // Step 4: Assert reload time is under 10 seconds
    expect(reloadTime).toBeLessThanOrEqual(10);

    // Step 5: Log result
    if (reloadTime <= 10) {
        console.log(`✅ Page Reloaded in ${reloadTime.toFixed(2)} seconds – Within Limit`);
    } else {
        console.log(`❌ Page Took ${reloadTime.toFixed(2)} seconds – Exceeded 10 seconds`);
    }
});