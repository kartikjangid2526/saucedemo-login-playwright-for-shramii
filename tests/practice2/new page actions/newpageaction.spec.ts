import {expect, test} from "@playwright/test";

test('new page action 1', async ({page}) => {
    await page.goto("https://demoqa.com/links")
    await page.waitForTimeout(2000);
    const [newpage] = await Promise.all([
        page.waitForEvent('popup'),
        await page.click(`//a[@id='simpleLink']`)
    ])
    await newpage.waitForLoadState()
    await newpage.click(`//div[@class='home-body']//div[2]//div[1]//div[2]`)
    await newpage.waitForTimeout(2000);

    const visibleobj =  newpage.locator(`//span[normalize-space()='Practice Form']`)
    await expect(visibleobj).toBeVisible()
    console.log('visibleobj', await visibleobj.textContent())
})