import {expect, test} from "@playwright/test";

test('multiple tabs sequential navigation', async ({page}) => {
    await page.goto("https://demoqa.com/links");
    await page.waitForTimeout(2000);

    // STEP 1: Pehla naya tab open karo
    const [firstNewTab] = await Promise.all([
        page.context().waitForEvent('page'),
        page.click(`//a[@id='simpleLink']`) // Home link click
    ]);

    await firstNewTab.waitForLoadState();
    console.log('First new tab URL:', firstNewTab.url());

    // STEP 2: Pehle naye tab par click karo (Forms menu)
    await firstNewTab.click(`//div[normalize-space()='Forms']`);
    await firstNewTab.waitForTimeout(1000);
    await firstNewTab.goBack()
    await page.waitForTimeout(2000);

    // STEP 3: Pehle naye tab par Practice Form link click karo
    const [secondNewTab] = await Promise.all([
        page.context().waitForEvent('page'),
        firstNewTab.click(`//img[@alt='Selenium Online Training']`) // Practice Form link click
    ]);

    await secondNewTab.waitForLoadState();
    console.log('Second new tab URL:', secondNewTab.url());

    await secondNewTab.fill(`//input[@class='navbar__search--input']`,`kartik`)
    await page.waitForTimeout(2000);



    // Optional: Saare tabs ko track karo
    // const allTabs = page.context().pages();
    // console.log(`Total tabs open: ${allTabs.length}`);

    // Har tab ka URL print karo
    // allTabs.forEach((tab, index) => {
    //     console.log(`Tab ${index + 1}: ${tab.url()}`);
    // });

    // Kisi bhi tab par switch karo
    // await allTabs[0].bringToFront(); // Original tab
    // await allTabs[1].bringToFront(); // First new tab
    // await allTabs[2].bringToFront(); // Second new tab

});