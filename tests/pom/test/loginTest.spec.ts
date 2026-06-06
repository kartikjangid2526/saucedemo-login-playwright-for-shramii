import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.spec';
import loginData from '../test-data/loginData.json';
import { Forgetpage } from '../pages/ForgetPage.spec';

test.describe('Invalid login test', () => {
  
  test.beforeEach(async ({ page }) => {
   page.goto('https://tutorialsninja.com/demo/');
  })
  test('Login with invalid credentials', async ({ page }) => {
    const ForgetPage = new Forgetpage(page);
    await ForgetPage.click_On_MyAccountLink();
    await ForgetPage.click_On_LoginIcon();
    await ForgetPage.click_On_Forgotten_Password();
    await ForgetPage.enter_Email(loginData.validUser.email);   
  })

  test.afterEach(async ({ page }) => {
    page.close();
  })  
});
 
