import {test} from '@playwright/test';

test('Page Handle Test Suite', async ({page})=> {
    await page.goto('https://automationtesting.co.uk/browserTabs.html');

    const [newtab] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//div[@class='row']/descendant::input").click()
    ])  
    await newtab.waitForLoadState();
    await newtab.locator("//textarea[contains(@name,'q')]").fill("Automation Testing");
    console.log( await newtab.title());
    await newtab.waitForTimeout(2000);
})