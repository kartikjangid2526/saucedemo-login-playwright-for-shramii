import {test, Page} from '@playwright/test';

export class logourtWebsitePage {
     readonly page: Page;
   
       constructor(page: Page) {
           this.page = page;
       }
    myAccount = "//span[normalize-space()='My Account']";
    logoutLink = "//a[normalize-space()='Logout']"; 



    async clickOnMyAccountLink() {
        await this.page.locator(this.myAccount).click();
    }
    async clickOnLogoutLink() {
        await this.page.locator(this.logoutLink).click();
    }

}