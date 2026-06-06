import { Page, test } from '@playwright/test';

export class AlertAcceptPage {
   readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    alertButton = "//button[contains(text(), 'Click for JS Alert')]"
    alertButton2 = "//button[contains(text(),'Click for JS Confirm')]"
    alertButton3 = "//button[contains(text(),'Click for JS Prompt')]"
    resultText = "//p[contains(@id,'result')]"


    async goto() {
        await this.page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    }
    async clickAlertButtonAndAccept() {
        this.page.once('dialog', dialog => dialog.accept());
        await this.page.click(this.alertButton);
        await this.page.waitForLoadState();
    }

    async clickAlertButtonAndDismiss() {

        this.page.once("dialog", async dialog => {
            console.log(dialog.message());
            await dialog.dismiss();
        })
        await this.page.click(this.alertButton2);
        await this.page.waitForLoadState();
    }

    async clickAlertButtonAndAcceptPrompt(inputText: string) {

        this.page.once("dialog", async dialog => {
            console.log(dialog.message());
            await dialog.accept(inputText);
        })
        await this.page.click(this.alertButton3);
        await this.page.waitForLoadState();
    }   
    async verifyPromptInputText(expectedText: string) {
        const resultLocator = this.page.locator(this.resultText);
        await expect(resultLocator).toHaveText(`You entered: ${expectedText}`);
        await this.page.waitForTimeout(2000);

    }
}
