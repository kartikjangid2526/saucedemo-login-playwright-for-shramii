import {test} from '@playwright/test';

test("compare loop", async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    const logo = page.locator(`//div[@class='header-logo']/descendant::img`);
    if ( await logo.isVisible()){
        console.log("Logo is visible");
    } else {
        console.log("Logo is NOT visible");
    }   
})