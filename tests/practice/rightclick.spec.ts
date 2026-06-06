import { test, expect } from "@playwright/test";

test("rightclick", async ({ page }) => {
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
    const box = page.locator("//span[@class='context-menu-one btn btn-neutral']");
    await box.click({ button: "right" });

    // Wait for the context menu to appear
    const editOption = page.locator('li.context-menu-item.context-menu-icon-edit');
    await expect(editOption).toBeVisible();

    // Set up dialog handler BEFORE clicking 'Edit'
    page.once("dialog", async dialog => {
        await dialog.accept();
    });

    // Click on the 'Edit' option (only once)
    await editOption.click();

    await page.waitForTimeout(2000);
});
