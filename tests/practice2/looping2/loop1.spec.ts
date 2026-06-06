import { test } from '@playwright/test';

test('loop 1', async ({page})=>{
    await page.goto('https://tutorialsninja.com/demo/');
    const products = page.locator(`//div[@class="product-thumb transition"]/div[@class="image"]`);
    const productCount = await products.count();
    for(let i=0 ; i<productCount; i++){
        await products.nth(i).click()
        await page.goBack()
        await page.waitForSelector('//div[@class="product-thumb transition"]/div[@class="image"]');
        console.log(`Clicked on product ${i+1}`);
    }

})