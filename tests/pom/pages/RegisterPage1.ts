import {Page, test} from '@playwright/test';

export class RegisterPage1 {
    readonly page;

    constructor(page: Page){
        this.page = page;
    }
    MyAccount_icon = "//span[normalize-space()='My Account']";
    Register_icon = "//a[normalize-space()='Register']";  
    Firstname_input = "//input[@id='FirstName']";
    Lastname_input = "//input[@id='LastName']";
    Email_input = "//input[@id='Email']";
    Password_input = "//input[@id='Password']";
    ConfirmPassword_input = "//input[@id='ConfirmPassword']";
    pricacy_policy_checkbox = "//input[@name='agree']";
    continue_button = "//input[@value='Continue']";
    continue_button1 = "//a[normalize-space()='Continue']";

    async clickMyAccountIcon() {
        await this.page.click(this.MyAccount_icon);
    }
    async clickRegisterIcon() {
        await this.page.click(this.Register_icon);
    }
    async enterFirstname(firstName : string){
        await this.page.fill(this.Firstname_input,firstName);
    }
    async enterLastname(LastName: string){
        await this.page.fill(this.Lastname_input,LastName)
    }
    async enterEmail(email: string){
        await this.page.fill(this.Email_input,email)
    }
    async enterPassword(password: string){
        await this.page.fill(this.Password_input,password)
    }
    async enterConfirmPassword(confirmPassword: string){
        await this.page.fill(this.ConfirmPassword_input,confirmPassword)
    }
    async clickPrivacyPolicyCheckbox(){
        await this.page.click(this.pricacy_policy_checkbox)
    }
    async clickRegisterButton(){
        await this.page.click(this.continue_button)
    }    
    

}
