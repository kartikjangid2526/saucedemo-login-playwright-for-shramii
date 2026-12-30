import {test, expect} from '@playwright/test'

export class SearchItem{
    readonly page: any
    constructor(page:any){
        this.page=page
    }   

    ProductIcon = "//a[text()=' Products']"
    Searchbox=`//input[@id='search_product']`
    SearchButton = "//button[@id='submit_search']"
    mainItem = ".features_items .productinfo p"

    async click_Production(){
        await this.page.locator(this.ProductIcon).click()
    }
    async enter_Searchbox(searchitem:string){
        await this.page.fill(this.Searchbox,searchitem)
    }
    async click_SearchButton(){
        await this.page.locator(this.SearchButton).click()
    }
    async click_mainItem(){
        await this.page.locator(this.mainItem).filter({ hasText: 'Blue Top' }).first().click()
    }
}