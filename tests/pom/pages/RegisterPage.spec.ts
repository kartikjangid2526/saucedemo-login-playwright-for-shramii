import { Page } from '@playwright/test';

export class RegisterPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Locators
    SelectGander = "//input[@id='gender-male']";
    firstNameInput = "//input[@id='FirstName']";
    lastNameInput = "//input[@id='LastName']";
    emailInput = "//input[@id='Email']";
    passwordInput = "//input[@id='Password']";
    confirmPasswordInput = "//input[@id='ConfirmPassword']";
    successMessage = '#content h1';
    Registericon = "//a[normalize-space()='Register']";
    registerButton = "//input[@id='register-button']";

    // ✅ Open homepage (NOT direct register URL)
    async Go_to_browser() {
        await this.page.goto('https://demowebshop.tricentis.com/');
        await this.page.waitForTimeout(1500); // human-like wait
    }

    // ✅ Navigate via UI (prevents verification trigger)
    async Go_To_Register_Page() {
        await this.page.click(this.Registericon);
    }

    async First_Name(firstName: string) {
        await this.page.fill(this.firstNameInput, firstName);
        await this.page.waitForTimeout(300);
    }

    async Last_Name(lastName: string) {
        await this.page.fill(this.lastNameInput, lastName);
        await this.page.waitForTimeout(300);
    }

    async Email(email: string) {
        await this.page.fill(this.emailInput, email);
        await this.page.waitForTimeout(300);
    }

    async Password(password: string) {
        await this.page.fill(this.passwordInput, password);
        await this.page.waitForTimeout(300);
    }

    async enterConfirmPassword(password: string) {
        await this.page.fill(this.confirmPasswordInput, password);
        await this.page.waitForTimeout(300);
    }
    async clickRegisterButton() {
        await this.page.click(this.registerButton);
        await this.page.waitForTimeout(500);
    }

}
