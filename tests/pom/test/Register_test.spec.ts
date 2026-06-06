import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage.spec';
import registerData from '../test-data/registerData.json';
const emailWithTimestamp = `kartik_${Date.now()}@test.com`;



test.describe('User Registration Test', async () => {

    test.beforeEach(async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.Go_to_browser();
        await registerPage.Go_To_Register_Page();
    });

    test('Go to Register Page', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.Go_To_Register_Page();
        await expect(page).toHaveURL('https://demowebshop.tricentis.com/register');
    })

    test('Register a new user successfully', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.First_Name(registerData.validUser.firstName);
        await registerPage.Last_Name(registerData.validUser.lastName);
        await registerPage.Email(emailWithTimestamp);
        await registerPage.Password(registerData.validUser.password);
        await registerPage.enterConfirmPassword(registerData.validUser.password);
        await registerPage.clickRegisterButton();

    });

})
