import { test, expect } from "@playwright/test";

test("Handle simple alert", async ({ page }) => {
  await page.goto("https://www.selenium.dev/selenium/web/alerts.html");

  page.once("dialog", async dialog => {
    console.log(dialog.message());
    await dialog.accept();
  });

  await page.click("#alert");
});

test("Handle prompt alert", async ({ page }) => {
    await page.goto("https://www.selenium.dev/selenium/web/alerts.html");

    await page.waitForTimeout(2000);

    page.once("dialog", async dialog=>{
        console.log(dialog.message());
        await dialog.accept("Kartik");
    })
    await page.click("//a[@id='prompt']")
    await page.waitForTimeout(2000);
    const resultText = await page.locator("//div[@id='text']").textContent();
    expect(resultText).toContain("Kartik");
    console.log("Result text:", resultText);
})
