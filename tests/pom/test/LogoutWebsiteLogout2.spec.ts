import {test,} from '@playwright/test';
import { logoutWebsitePage } from '../pages/LogoutWebsitePage_2.spec';
import  {loginFunctionlity} from '../pages/loginFunctionliltyPage.spec';
import loginData from '../test-data/loginData.json';

test.describe('Logout Functionality Tests', () => {
  
    test.beforeEach(async ({ page }) => {
        await page.goto('https://tutorialsninja.com/demo/');
    })
    test('login the website', async ({page})=>{
        const loginfunc = new loginFunctionlity(page);
        await loginfunc.clickOnMyAccountLink();
        await loginfunc.clickOnLoginIcon();
        await loginfunc.enterEmail(loginData.validUser.email);
        await loginfunc.enterPassword(loginData.validUser.password);
        await loginfunc.clickOnLoginButton();
    })
    test('logout from the website', async ({page})=>{
        const logoutpage = new logoutWebsitePage(page);     
    })
    test.afterEach(async ({ page }) => {
        page.close();
    })
})