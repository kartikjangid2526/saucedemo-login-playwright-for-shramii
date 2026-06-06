import { test, expect } from '@playwright/test';

test.only('Login with OTP flow + Product Search', async ({ page, context }) => {
    await page.goto('https://www.healthkart.com/');

    // Search for product
    const searchInput = 'mb';
    await page.locator(`//input[@id='searchInput']`).fill(searchInput);
    await page.press(`//input[@id='searchInput']`, 'Enter');
    await page.waitForTimeout(3000);

    // Click on the product and wait for new page/tab to open
    const [productPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator(`//div[text()='-   1 kg  Crunchy ']`).first().click(),
    ]);

    // Validate product detail page is visible on new tab
    const productDetail = productPage.locator(`//section[@class='firstFoldDesktop_container__2dVhS']`);
    await expect(productDetail).toBeVisible();
    console.log('Product Detail Page is displayed for:', await productDetail.textContent());
});
