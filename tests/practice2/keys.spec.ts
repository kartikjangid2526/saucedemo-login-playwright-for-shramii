import { test, expect } from "@playwright/test";

test("keys", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/key_presses");

    const input = page.locator("//input[@id='target']");
    await input.click(); // cursor focus karao

    await page.keyboard.down("Shift");       // Shift daba do
    await page.keyboard.type("kartik");      // keyboard se type karo
    await page.keyboard.up("Shift");         // Shift chhod do

    await page.waitForTimeout(4000);

    // 'id' attribute nikalo
    const valueAttr = await input.getAttribute("id");
    console.log("getAttribute se value:", valueAttr);

    // jo actual text likha gaya hai
    const valByInputValue = await input.inputValue();
    console.log("inputValue se value:", valByInputValue);

    await page.waitForTimeout(2000);
});