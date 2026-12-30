import {Page} from '@playwright/test';

export class registerPage{
    page:Page
    constructor(page:Page){
        this.page=page
    }
    Username = '//input[@name="username"]'
    Password = '//input[@name="password"]'
    Submit = '//button[@type="submit"]'

    async enter_Username(username:string){
        await this.page.fill(this.Username,username);
    }
    async enter_Password(password:string){
        await this.page.fill(this.Password,password);
    }
    async click_Submit(){
        await this.page.click(this.Submit);
    }   
}