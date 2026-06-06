import { test } from '@playwright/test';
import { Forgetpage } from '../pages/ForgetPage.spec';
import loginData from '../test-data/loginData.json';    

test.describe("forget password functionality", () => {
    test.beforeEach("Navigate to the website", async ({ page }) => {

        await page.goto('https://tutorialsninja.com/demo/')
    })
    test("navigate to the login field and click on the forget password link", async ({ page }) => {
        const forgetPage = new Forgetpage(page)
        await forgetPage.click_On_MyAccountLink()
        await forgetPage.click_On_LoginIcon()
        await forgetPage.click_On_Forgotten_Password()
    })
    test("enter email address to reset password", async ({ page }) => {
        const forgetPage = new Forgetpage(page)
        await forgetPage.enter_Email(loginData.validUser.email)
    })
    test.afterEach(async ({ page }) => {
        page.close();
    })
})