import {Page, test } from '@playwright/test';

export class LoginPage2{
    readonly page : Page

    constructor(page: Page) {
        this.page = page;
    }

    MyAccount_icon = `//span[normalize-space()='My Account']`
    Login_Option = `//a[normalize-space()='Login']`
    Email_input = `//input[@id='input-email']`
    Password_input = `//input[@id='input-password']`
    login_Btn = `//input[@value='Login']`

    async clickOnMyAccountIcon(){
      await  this.page.click(this.MyAccount_icon)
    }
    async clickOnLoginOption(){
       await this.page.click(this.Login_Option)
    }
    async enterEmail(email: string){        
      await  this.page.fill(this.Email_input,email)
    }
    async enterPassword(password: string){
        await this.page.fill(this.Password_input, password)
    }
    async clickOnLoginButton(){
        await this.page.click(this.login_Btn)
    }

}