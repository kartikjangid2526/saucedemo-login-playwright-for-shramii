import { test, expect } from '@playwright/test';

test('HK Search Function - Invalid Search', async ({ page, context }) => {
    // 1. Go to the home page
    await page.goto('https://www.healthkart.com/');

    const validKeyword = 'Fuel One Whey Max- 2.2 lb Chocolate (Pouch)';
    await page.fill(`//input[@id='searchInput']`, validKeyword);
    await page.press(`//input[@id='searchInput']`, 'Enter');
    await page.waitForTimeout(3000); // Wait for search results to load

    // 2. Click on the addtocart button of the first product in the search results
    await page.locator(`(//button[text()='Add to Cart'])[1]`).click();
    await page.waitForTimeout(3000); // Wait for the cart to update

    // Scroll back to the top of the page
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000); // Optional: wait to see the scroll

    //4. Click on the cart icon to view the cart
    await page.locator(`//span[contains(@class,'header-icons cart-icon-box')]`).click();
    await page.waitForTimeout(3000); // Wait for the cart to update after adding the product

    // 4. Check if the product is visible in the cart
    const cartItem = page.locator("//a[normalize-space(text())='Fuel One Whey Max, 2.2 lb Chocolate (Pouch)']");
    await expect(cartItem).toBeVisible();
    console.log(' Product added to cart successfully.');

    // 5. Remove the product from the cart
    await page.locator(`//a[@class="remove cartItem_remove__1ighS"]`).click();
    await page.waitForTimeout(3000); // Wait for the cart to update after removal

    const cartEmptyMessage = await page.locator("//div[contains(@class,'ConfirmBoxTpl2_popup-box-message__eSFae')]").isVisible();
    expect(cartEmptyMessage).toBeTruthy();
    console.log(' Product removed from cart successfully.');

    await page.locator(`//button[normalize-space()='Remove']`).click();
    await page.waitForTimeout(3000); // Wait for the cart to update after confirmation  
});
