import {test, expect} from '@playwright/test';

export class SearchItem2{
    readonly page: any
    constructor(page:any){
        this.page=page
    }
    ProductIcon = "//a[text()=' Products']"
    Searchbox=`//input[@id='search_product']`
    SearchButton = "//button[@id='submit_search']"
    itemDescription = `//p[text()='//div[@class='product-details']/descendant::p`

    async click_Production(){
        await this.page.locator(this.ProductIcon).click()
    }   
    async enter_Searchbox(searchitem:string){
        await this.page.locator(this.Searchbox).fill(searchitem)
    }
    async click_SearchButton(){
        await this.page.locator(this.SearchButton).click()
    }
   
  
}