import {test} from '@playwright/test';
import { LoginPage2 } from '../pages/LoginPage2.spec';
import loginData from '../test-data/loginData.json';

test.describe('login test', async ()=>{
    
    test.beforeEach(async ({page})=>{
    await  page.goto('https://tutorialsninja.com/demo/')
    })
    test('Login with valid credentials', async ({page})=>{
        const loginPage2 = new LoginPage2(page);
        await loginPage2.clickOnMyAccountIcon();
        await loginPage2.clickOnLoginOption();
        await loginPage2.enterEmail(loginData.validUser.email);
        await loginPage2.enterPassword(loginData.validUser.password);
        await loginPage2.clickOnLoginButton();
    })
    test.afterEach(async ({page})=>{
       await page.close();
    });
})