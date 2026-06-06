import {test} from '@playwright/test';
import { AddUserOrangeHRM } from '../pages/AddUserOrangeHRMPage.spec';
import { loginOrangePage } from '../pages/loginOrangePage.spec';
import loginData from '../test-data/loginData.json';

test.describe("Add user in orange hrm website", () => {
    
    test.beforeEach(async ({ page }) => {
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    });

    // Dono kaam ek hi test mein karo
    test("Should login and add a new user successfully", async ({ page }) => {
        const loginOrange = new loginOrangePage(page);
        const addUserOrangeHRM = new AddUserOrangeHRM(page);

        // 1. Login Step
        await loginOrange.enterUserName(loginData.OrangeHRM.username);
        await loginOrange.EnterUserPass(loginData.OrangeHRM.password);
        await loginOrange.ClickOnLoginBtn();

        // 2. Add User Step (Ab ye kaam karega kyunki login ho chuka hai)
        await addUserOrangeHRM.ClickOnPIMIcon();
        await addUserOrangeHRM.ClickOnAddBtn();
        await addUserOrangeHRM.EnterFirstName("Kartik");
        await addUserOrangeHRM.EnterLastName("Jangid");
        await addUserOrangeHRM.ClickOnSaveBtn();
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });
});