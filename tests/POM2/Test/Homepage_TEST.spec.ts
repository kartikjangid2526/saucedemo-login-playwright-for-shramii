import {test, expect} from '@playwright/test'
import { Homepage } from '../Page/homepage2_page';
import login2data from '../Test-data2/login2data.json'

test.describe('Homepage Test Suite', () => {
    test.beforeEach('Navigate to the website', async ({ page }) => {
        await page.goto('https://automationexercise.com/')
    })

    test('fill the registration form and submit', async ({ page }) => {
        const homepage = new Homepage(page);
        await homepage.click_LoginBtn();
        await homepage.enter_Username(login2data.login2data.username);
        await homepage.enter_EmailName(login2data.login2data.Emailname);
        await homepage.click_Singup_Btn();
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    })

})
