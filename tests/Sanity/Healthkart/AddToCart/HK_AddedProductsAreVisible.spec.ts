import { test, expect } from '@playwright/test';

test('HK Search Function - Invalid Search', async ({ page, context }) => {
    // 1. Go to the home page
    await page.goto('https://www.healthkart.com/');
    const invalidKeyword = 'Fuel One Whey Max- 2.2 lb Chocolate (Pouch)';
    await page.fill(`//input[@id='searchInput']`, invalidKeyword);
    await page.press(`//input[@id='searchInput']`, 'Enter');
    await page.waitForTimeout(3000); // Wait for search results to load

    // Click on the product, wait for new page/tab
    const [productPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator(`//div[text()='-   2.2 lb  Chocolate (Pouch) ']`).click(),
    ]);
    await productPage.waitForLoadState();

    // Click the "Add to Cart" button (update selector as needed)
    await productPage.locator("//button[normalize-space()='Add To Cart']").click();
    await productPage.waitForTimeout(3000); // Wait for the cart to update 

    // Check if the product is visible in the cart (update selector as needed)
    const cartItem = await productPage.locator("//a[contains(text(),'Fuel One Whey Max, 2.2 lb Chocolate (Pouch)')]").isVisible();
    expect(cartItem).toBeTruthy();
    console.log('Product added to cart successfully: ' + cartItem);
});