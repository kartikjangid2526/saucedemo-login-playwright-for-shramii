import {test} from '@playwright/test';
import { logourtWebsitePage } from '../pages/LogoutWebsitePage.spec';
import { LoginPage } from './../pages/loginPage.spec';

test.describe('login dunctionality test', async ()=>{
    test.beforeEach(async ({ page }) => {
        await page.goto("https://tutorialsninja.com/demo/");
    })

    test(' login the wesbite', async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.clickOnMyAccountLink
        await loginPage.clickLoginIcon();
        await loginPage.usermane("kartikjangid1000gmail.com");   
        await loginPage.password("Test@123");
        await loginPage.clickLoginButton();

    })
    test('logout tthe logged in website', async ({page})=>{
        const logoutPage = new logourtWebsitePage(page);
        await logoutPage.clickOnMyAccountLink();
        await logoutPage.clickOnLogoutLink();
    })
    test.afterEach(async ({ page }) => {
        page.close();
    }); 

})
