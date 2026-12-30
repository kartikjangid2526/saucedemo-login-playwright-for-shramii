import {Page, test} from '@playwright/test';

export class Forgetpage {
    readonly page: Page
constructor(page:Page){
    this.page= page
}
    MyaccountLink = `//span[normalize-space()='My Account']` ;
    LoginIcon =`//a[normalize-space()='Login']`
    Forgotten_Password = `//div[@class='form-group']//a[normalize-space()='Forgotten Password']`
    InputEmailField = `//input[@id='input-email']`

    async click_On_MyAccountLink(){
        await this.page.click(this.MyaccountLink);
    }   
    async click_On_LoginIcon(){
        await this.page.click(this.LoginIcon);
    }   
    async click_On_Forgotten_Password(){
        await this.page.click(this.Forgotten_Password);
    }
    async enter_Email(email:string){
        await this.page.fill(this.InputEmailField,email);
    }
}   