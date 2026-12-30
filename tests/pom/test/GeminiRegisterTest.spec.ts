import {test} from '@playwright/test';
import { registerPage } from '../pages/GeminiRegisterPage';

test.describe('Register Test Suite', () => {
    test.beforeEach('Navigate to the website', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/login')
    })
    test('fill the registration form and submit', async ({ page }) => {
        const registerPageInstance = new registerPage(page)
        await registerPageInstance.enter_Username('testuser')
        await registerPageInstance.enter_Password('testpassword')
        await registerPageInstance.click_Submit()
    })
    test.afterEach(async ({ page }) => {
        await page.close();
    })
        
})