import {test} from '@playwright/test';
import { RegisterPage1 } from '../pages/RegisterPage1.spec.ts';
import registerData from '../test-data/registerData.json';
const emailWithTimestamp = `kartik_${Date.now()}@test.com`;

test.describe('Regitser the wesbite',() => {

    test.beforeEach(async({page})=>{
        const registerPage1 = new RegisterPage1(page);
        await page.goto('https://tutorialsninja.com/demo/');
    })
    
    test ('Navigate to Register Page', async({page})=>{
        const registerPage1 = new RegisterPage1(page);
        await registerPage1.clickMyAccountIcon();
        await registerPage1.clickRegisterIcon();
    })

    test('fill the register form', async({page})=>{
        const registerPage1 = new RegisterPage1(page);
        await registerPage1.enterFirstname(registerData.validUser.firstName);
        await registerPage1.enterLastname(registerData.validUser.lastName);
        await registerPage1.enterEmail(emailWithTimestamp);
        await registerPage1.enterPassword(registerData.validUser.password);
        await registerPage1.enterConfirmPassword(registerData.validUser.password);
        await registerPage1.clickPrivacyPolicyCheckbox();
        await registerPage1.clickRegisterButton();        
    })
    test.afterEach("close the browser", async({page})=>{
        page.close();
    })
    
})