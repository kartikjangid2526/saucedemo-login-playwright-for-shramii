import { test, expect } from '@playwright/test';

test.only('Login with OTP flow + Product Search', async ({ page, context }) => {
    await page.goto('https://www.healthkart.com/');

    // Search for product
    const searchInput = 'Pintola All Natural Peanut Butter,  1 kg  Creamy';
    await page.locator(`//input[@id='searchInput']`).fill(searchInput);
    await page.press(`//input[@id='searchInput']`, 'Enter');
    await page.waitForTimeout(3000);

    // Click on the product and wait for new page/tab to open1
    const [productPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator(`//div[text()='-   1 kg  Crunchy ']`).first().click(),
    ]);

    const addtocart = productPage.locator(`//button[normalize-space()='Add To Cart']`);
    await addtocart.click()
    await page.waitForTimeout(8000); // Wait for the cart to update
    // const Carticon = productPage.locator(`//span[contains(@class,'header-icons cart-icon-box float-l')]//*[name()='svg']`)
    // await Carticon.click()
    // await page.waitForTimeout(2000); // Wait for the cart to open       
    const addedProduct = productPage.locator("//a[text()='Pintola All Natural Peanut Butter,  1 kg  Crunchy ']");
    await expect(addedProduct).toBeVisible();
    const productName = (await addedProduct.textContent())?.trim();
    console.log('Product name in cart:', productName);

})