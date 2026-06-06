import {expect, test} from "@playwright/test";

test("getcatiantext ", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/notification_message_rendered")
    await page.waitForTimeout(5000);

    const messageText = await page.locator("//h3[normalize-space()='Notification Message']").textContent();
    expect(messageText).toContain("Notification");
    console.log("get contain text:", messageText);
})