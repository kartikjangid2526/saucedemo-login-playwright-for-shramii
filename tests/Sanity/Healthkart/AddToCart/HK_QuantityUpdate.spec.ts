import { test, expect } from '@playwright/test';

test('HK Search Function - Invalid Search', async ({ page, context }) => {
    // 1. Go to the home page
    await page.goto('https://www.healthkart.com/');

    const validKeyword = 'Fuel One Whey Max- 2.2 lb Chocolate (Pouch)';
    await page.fill(`//input[@id='searchInput']`, validKeyword);
    await page.press(`//input[@id='searchInput']`, 'Enter');
     await page.waitForLoadState(); // Wait for search results to load

    // 2. Click on the addtocart button of the first product in the search results
    await page.locator(`(//button[text()='Add to Cart'])[1]`).click();
     await page.waitForTimeout(3000); // Wait for the cart to update

    // 3. Scroll back to the top of the page
    await page.evaluate(() => window.scrollTo(0, 0));
     await page.waitForLoadState(); // Optional: wait to see the scroll

    //4. Click on the cart icon to view the cart
    await page.locator(`//span[contains(@class,'header-icons cart-icon-box')]`).click();
     await page.waitForLoadState(); // Wait for the cart to update after adding the product

    //  5. check the quantity of the product in the cart
    await page.locator(`(//a[@data-role='item-plus'])[1]`).click();
     await page.waitForTimeout(3000); // Wait for the cart to update after increasing quantity

    // 6. Verify the quantity has been updated   
    const quantityInput = page.locator(`//input[@id='edit']`);
    let quantityValue = await quantityInput.inputValue();
    console.log('Quantity after increment:', quantityValue);
    await page.waitForLoadState(); // Wait for the cart to update after increment

    // Click on the minus button to decrease quantity
    await page.locator(`(//a[contains(@class,'minus icon')])[1]`).click();
    await page.waitForTimeout(2000); // Wait for the cart to update after decreasing quantity

    // Get and print the updated quantity after decrement
    const quantityInput2 = page.locator(`//input[@id='edit']`);
    let quantityValue2 = await quantityInput2.inputValue();
    console.log('Quantity after increment:', quantityValue2);

});