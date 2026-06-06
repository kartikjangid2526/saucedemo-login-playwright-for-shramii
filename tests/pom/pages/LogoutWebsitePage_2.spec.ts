import {Page, test} from '@playwright/test';

export class logoutWebsitePage {
    readonly page:Page;
    constructor(page:Page){
        this.page = page
    }
    logoutIcon = `//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Logout']`

    async clickOnLogoutIcon(){
        await this.page.click(this.logoutIcon);
    }
}
