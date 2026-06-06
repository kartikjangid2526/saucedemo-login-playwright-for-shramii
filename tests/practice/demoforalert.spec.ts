import test, { expect } from '@playwright/test';

export { test, expect } from '@playwright/test';

test('Demo for Alert', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Alerts.html');

    await page.locator("//a[normalize-space()='Alert with Textbox']").click();
    // await page.locator("//div[@id='OKTab']/child::button").click()

    // Wait for the alert to appear and accept it
    page.on('dialog', async (alert) => {
        const alertMessage = alert.message();
        console.log('Alert message:', alertMessage);
        await alert.accept();
    });

    // Click on the button to trigger the alert
    await page.locator("//button[normalize-space()='click the button to demonstrate the prompt box']").click();

    // const alertText = await page.locator("//p[@id='demo']").textContent();
    // expect(alertText).toContain('You Pressed Cancel');
    // console.log('Alert text:', alertText);
    // await page.close();
});