import { test, expect } from '@playwright/test';

test.only('Login with OTP flow', async ({ page }) => {
    await page.goto('https://www.healthkart.com/');
    await page.locator(`//button[normalize-space()='Login']`).click();
    await page.waitForLoadState();
    
    await page.locator(`//input[@placeholder="Enter your phone number"]`).fill('9557835619');
    await page.waitForTimeout(2000);
    
    await page.locator(`//button[text()='Get OTP']`).click();
    await page.waitForTimeout(4000); // wait for OTP field to load

    // ---- OTP Fill Logic Start ----
    await page.locator(`//input[@placeholder='Enter OTP']`);
    await page.waitForTimeout(10000)

    const validKeyword = 'Fuel One Whey Max- 2.2 lb Chocolate (Pouch)';
    await page.fill(`//input[@id='searchInput']`, validKeyword);
    await page.press(`//input[@id='searchInput']`, 'Enter');
    await page.waitForLoadState(); // Wait for search results to load

    await page.locator(`(//button[text()='Add to Cart'])[1]`).click();
    await page.waitForTimeout(3000); // Wait for the cart to update

    // 3. Scroll back to the top of the page
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForLoadState(); // Optional: wait to see the scroll

    //4. Click on the cart icon to view the cart
    await page.locator(`//span[contains(@class,'header-icons cart-icon-box')]`).click();
    await page.waitForLoadState(); // Wait for the cart to update after adding the product

    await page.locator(`//a[text()='Proceed to Pay']`).click();
    await page.waitForTimeout(3000); // Wait for the payment page to load

    // verify the url 
    const currentUrl = page.url();
    // Optionally, add an assertion to check the URL
    expect(currentUrl).toContain('https://www.healthkart.com/order/SelectAddress.action?pre=');
    console.log('Successfully navigated to the payment page: ' + currentUrl);
    
});