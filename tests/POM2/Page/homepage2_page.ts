import { Locator, Page } from '@playwright/test'


export class Homepage{
    readonly page: Page;
    readonly productCards: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page){
        this.page=page
        this.productCards = page.locator('.inventory_item');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }
    LoginBtn = "//a[text()=' Signup / Login']"
    Username = "//input[@placeholder='Name']"
    EmailName= "//div[@class='signup-form']/descendant::input[@name='email']"
    Signup_btn= "//button[normalize-space()='Signup']"

    async addProductToCart(productName: string){
        const productCount = await this.productCards.count();

        for (let i = 0; i < productCount; i++) {
            const card = this.productCards.nth(i);
            const name = await card.locator('.inventory_item_name').textContent();

            if (name === productName) {
                await card.getByRole('button', { name: 'Add to cart' }).click();
                break;
            }
        }
    }

    async click_LoginBtn(){
        await this.page.click(this.LoginBtn)
    }
    async enter_Username(username:string){
        await this.page.fill(this.Username,username);
    }

    async enter_EmailName(Emailname:string){
        await this.page.fill(this.EmailName,Emailname);
    }
    
    async click_Singup_Btn(){
        await this.page.click(this.Signup_btn)
    }
}