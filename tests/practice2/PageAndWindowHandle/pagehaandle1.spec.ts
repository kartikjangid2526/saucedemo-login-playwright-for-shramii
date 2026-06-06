import {test} from '@playwright/test';

test('page handle 1', async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    const [new_page] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[normalize-space()='Google+']`).click()
    ])

    const header = new_page.locator(`//ul[@class='header__bottom__links has-dropdown-nav']/li`)
       
    for(const headers of await header.all()){
        await headers.hover();
        console.log( await headers.textContent());
        await new_page.waitForTimeout(1000);
       
    }
})