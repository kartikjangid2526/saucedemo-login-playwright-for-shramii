import {Page, test} from "@playwright/test";

export class AddUserOrangeHRM{
    readonly page : Page 
    constructor (page:Page){
        this.page = page;
    }
    PIM_Icon = `//a[@class='oxd-main-menu-item active']`
    Btn_Add = `//button[normalize-space()='Add']`
    FirstName_input = `//input[@placeholder='First Name']`
    LastName_input = `//input[@placeholder='Last Name']`
    Save_btn = `//button[normalize-space()='Save']`

    async ClickOnPIMIcon(){
        await this.page.click(this.PIM_Icon)
    }
    async ClickOnAddBtn(){
        await this.page.click(this.Btn_Add)
        await this.page.waitForTimeout(2000)
    }
    async EnterFirstName(FirstName : string){
        await this.page.fill(this.FirstName_input, FirstName)
        await this.page.waitForTimeout(2000)        
    }
    async EnterLastName(LastName : string){
        await this.page.fill(this.LastName_input, LastName)
        await this.page.waitForTimeout(2000)
    }
    async ClickOnSaveBtn(){
        await this.page.click(this.Save_btn)
        await this.page.waitForTimeout(2000)
    }
}