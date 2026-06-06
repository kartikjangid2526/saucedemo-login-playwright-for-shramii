import { test } from '@playwright/test';

test("page handle 3", async ({ page }) => {
    await page.goto("https://demoqa.com/links");
    const [newtab] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[@id='simpleLink']`).click()
    ])
    await newtab.waitForLoadState();
    const categoryTexts = await newtab.locator("//div[contains(@class,'category-cards')]//h5").all();

for (const text of categoryTexts) {
    const categoryText = await text.innerText();
    console.log(categoryText);

    if (categoryText === 'Alerts, Frame & Windows') {
        await text.click();
        break;
    }
}
    // await newtab.locator(`//h5[contains(text(),'Alerts, Frame & Windows')]`).click();
    // console.log(await newtab.title());
    await newtab.waitForLoadState();
    // Navigate to Alerts section
    await newtab.locator("//span[text()='Alerts']").click();
    // Handle alert
    newtab.once('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    await newtab.click(`//button[@id='alertButton']`);
})