import { Page, expect } from "@playwright/test";

export class PrintAllProductPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    // Locators
    pageTitle = `//div[@class='app_logo']`;
    dropdown = `//span[@class='select_container']`;
    AllProductNames = `//div[@class='inventory_item_name ']`; 

   async gotoBrowser() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
    await this.page.waitForTimeout(1500); // human-like wait
    }
    async verifyPageTitle() {
        await this.page.waitForSelector(this.pageTitle);
        const pageTitle = await this.page.locator(this.pageTitle).textContent();        
        expect(pageTitle).toContain('Swag Labs');
        console.log("Page title:", pageTitle); 
    }
    async printAllProductNames() {
        await this.page.waitForSelector(this.AllProductNames);
        const productNames = await this.page.locator(this.AllProductNames).allTextContents();
        console.log("Product Names:");
        for (const productName of productNames) {
            console.log(productName);
        }
    }
}

