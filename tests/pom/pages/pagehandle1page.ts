import { test, expect, Page } from '@playwright/test';

export class AlertAcceptPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    newtabButton = "//button[contains(.,'New Tab')]"
    textBox = "//h1[contains(.,'This is a sample page')]"


    async goto() {
        await this.page.goto('https://demoqa.com/browser-windows');
    }
    async switchWindowAndVerifyTitle() {
        const [newTab] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.click(this.newtabButton)
        ])
        console.log(await newTab.title());
        const textBox = newTab.locator(this.textBox);
        await expect(textBox).toBeVisible();
    }
    async printTitle() {
        console.log(await this.page.title());
    }


}