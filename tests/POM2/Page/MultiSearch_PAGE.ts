import { test, expect } from '@playwright/test';

export class MultiSearch {
    readonly page: any;
    constructor(page: any) {
        this.page = page
    }
    Product = "//a[@href='/products']"
    async click_On_Product() {
        await this.page.locator(this.Product).click()
    }
    
}