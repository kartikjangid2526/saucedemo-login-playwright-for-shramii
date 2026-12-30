import { Locator, Page, test } from '@playwright/test'

export class Loginpagedemo {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginBtn: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('.error-message-container');
    }     
    async enter_User_name(username: string){
    await this.usernameInput.fill(username);
}
    async enter_Password(password: string){
    await this.passwordInput.fill(password);
}
    async click_LoginBtn(){
    await this.loginBtn.click();
}
}    