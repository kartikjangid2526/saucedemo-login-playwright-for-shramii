import { test, expect } from '@playwright/test';

test('Search and add iMac to cart', async ({ page }) => {
    // Go to the demo site
    await page.goto('http://tutorialsninja.com/demo');
    await page.setViewportSize({ width: 1280, height: 800 });

    // Search for iMac
    await page.locator('input[placeholder="Search"]').fill('iMac');
    await page.locator('button.btn.btn-default.btn-lg').click();

    // Click on the searched product
    await page.locator('a:has-text("iMac")').first().click();

    // Add to cart
    await page.locator('#button-cart').click();

    // Go to Shopping Cart
    await page.locator('span:has-text("Shopping Cart")').click();

    // Assert iMac is visible in the cart
    const imacInCart = page.locator('a:has-text("iMac")').nth(1);
    await expect(imacInCart).toBeVisible();
});