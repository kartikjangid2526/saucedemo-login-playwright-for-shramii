import { test, expect } from "@playwright/test";
import { Homepage } from "../Page/homepage2_page";
import { Loginpagedemo } from "../Page/Loginpagedemo";
import * as data from "../Test-data2/login2data.json"

test.describe("Login Test Suite", () => {
    test.beforeEach("Navigate to the website", async ({ page }) => {
        await page.goto("https://www.saucedemo.com/");
    });

    test("Login with valid credentials", async ({ page }) => {
        const loginPage = new Loginpagedemo(page);

        await loginPage.enter_User_name(data.$schema_login.username);
        await loginPage.enter_Password(data.$schema_login.password);
        await loginPage.click_LoginBtn();
        await expect(page).toHaveTitle("Swag Labs");
    });
   
    test.afterEach(async ({ page }) => {
        await page.close();
    })

});