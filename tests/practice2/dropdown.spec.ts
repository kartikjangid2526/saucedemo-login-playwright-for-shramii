import {expect, test} from "@playwright/test";

test ("demo for alert message", async ({page}) => {
    await page.goto("https://www.lambdatest.com/selenium-playground/select-dropdown-demo")
    await page.locator("//select[@id='select-demo']").selectOption("Monday")
    const visible_message =  page.locator("//p[@class='selected-value text-size-14']")
    await expect(visible_message).toHaveText("Day selected :- Monday")
    await page.waitForTimeout(5000)
    await page.locator("//select[@id='select-demo']").selectOption("Tuesday")
    await expect(visible_message).toHaveText("Day selected :- Tuesday")
    await page.waitForTimeout(5000)

})