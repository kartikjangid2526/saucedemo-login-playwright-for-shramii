import { test } from "@playwright/test";

test("selectDropdown", async ({ page }) => {
    await page.goto("https://www.letskodeit.com/practice");
    await page.waitForTimeout(1000);

    // Locate the <select> dropdown (not the option)
    const dropdown = page.locator("//select[@id='carselect']");

    // Locate all the options inside the dropdown
    const options = dropdown.locator("option");

    // Loop through all options and select one by one
    for (const option of await options.all()) {
        const value = await option.getAttribute("value");
        await dropdown.selectOption(value);
        await page.waitForTimeout(1000);
    }
});
