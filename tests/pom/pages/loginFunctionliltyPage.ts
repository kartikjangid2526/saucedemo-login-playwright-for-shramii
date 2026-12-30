import { Page, test } from '@playwright/test';

export class loginFunctionlity {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    MyAccountLink = "//span[normalize-space()='My Account']";
    loginBtn = "//a[normalize-space()='Login']";
    emailField = "#input-email";
    passwordField = "#input-password";

    async clickOnMyAccountLink() {
        await this.page.locator(this.MyAccountLink).click();
    }
    async clickOnLoginIcon() {
        await this.page.locator(this.loginBtn).click();
    }
    async enterEmail(email: string) {
        await this.page.locator(this.emailField).fill(email);
    }
    async enterPassword(password: string) {
        await this.page.locator(this.passwordField).fill(password);
    }
    async clickOnLoginButton() {
        await this.page.locator(this.loginBtn).click();
    }

}
