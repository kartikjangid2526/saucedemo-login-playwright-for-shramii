import {test} from "@playwright/test";

test('date picker', async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/tables");

})