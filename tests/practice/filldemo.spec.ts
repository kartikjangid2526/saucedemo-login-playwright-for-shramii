import {test, expect} from '@playwright/test';
import loginData from '../pom/test-data/loginData.json';

test('Demo for Fill', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Register.html')
    await page.locator("//input[@placeholder='First Name']").fill(loginData.validUser.firstName);
    await page.locator("//input[@placeholder='Last Name']").fill(loginData.validUser.lastName);
    await page.locator("//input[@type='email']").fill(loginData.validUser.email);
    await page.locator("//input[@id='firstpassword']").fill(loginData.validUser.password);
   
})