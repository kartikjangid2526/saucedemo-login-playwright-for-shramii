import {test} from '@playwright/test';
import { loginFunctionlity } from '../pages/loginFunctionliltyPage.spec';
import loginData from '../test-data/loginData.json';

test.describe('Login Functionality Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://tutorialsninja.com/demo/");
    })
    test(' login with vaild credentials', async ({page})=>{
        const loginFunc = new loginFunctionlity(page);
        await loginFunc.clickOnMyAccountLink();
        await loginFunc.clickOnLoginIcon();
        await loginFunc.enterEmail(loginData.validUser.email);
        await loginFunc.enterPassword(loginData.validUser.password);
        await loginFunc.clickOnLoginButton();
    })
    test.afterEach(async ({ page }) => {
        page.close();
    });
})