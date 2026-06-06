import { test } from "@playwright/test";

test('search customers', async ({ page }) => {

    // // Set user agent before navigation
    // await page.context().setExtraHTTPHeaders({
    //     'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36'
    // });

    await page.goto('https://admin-demo.nopcommerce.com/login?ReturnUrl=%2Fadmin%2F', { waitUntil: 'networkidle' });

    // Email & Password
    await page.fill("#Email", "admin@yourstore.com");
    await page.fill("#Password", "admin");

    // Login
    await page.click("button[type='submit']");
    await page.waitForLoadState('networkidle');

    // confirm I'm human
    console.log('I am human');
    await page.evaluate(() => localStorage.setItem('imHuman', 'true'));

    // Customers menu
    await page.click(`//a[@href='#']//p[contains(text(),'Customers')]`);
    await page.click(`//a[@href='/Admin/Customer/List']//p[contains(text(),'Customers')]`);
    await page.waitForLoadState('networkidle');

    const names = ['a', 'b', 'c', 'd', 'e', 'f'];

    for (let i = 0; i < names.length; i++) {
        console.log(`Searching for customers with letter: ${names[i]}`);
        await page.fill(`#SearchEmail`, names[i]);
        await page.waitForTimeout(1000);
        await page.click(`#search-customers`);
        await page.waitForTimeout(2000);
    }
});
