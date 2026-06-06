import {Page, test} from "@playwright/test";

export class loginOrangePage{
    readonly page : Page

    constructor(page: Page){
        this.page = page
    }
    User_name_input = `//input[@placeholder='Username']`
    User_password_input = `//input[@placeholder='Password']`
    Login_btn = `//button[normalize-space()='Login']`

    async enterUserName(UserName : string){
        await this.page.fill(this.User_name_input, UserName)
    }
    async EnterUserPass(UserPass : string){
        await this.page.fill(this.User_password_input, UserPass)
    }
    async ClickOnLoginBtn(){
        await this.page.click(this.Login_btn)   
    }
}