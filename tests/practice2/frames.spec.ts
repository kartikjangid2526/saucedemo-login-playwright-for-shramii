import {test} from "@playwright/test";

test("fames", async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/")
    await page.waitForTimeout(5000);
    const frames = page.frames();
    console.log("Total Frames:", frames.length);
    const frame3 = frames[3];
    await frame3.locator("input[name='mytext3']").fill("Hello Frame3");
    const innerFrame = frame3.frameLocator("//iframe[normalize-space()='Loading...']");
    // Uske andar span par click karo
    await innerFrame.locator("//span[normalize-space()='General Web Automation']").click();
    await page.waitForTimeout(5000);

})