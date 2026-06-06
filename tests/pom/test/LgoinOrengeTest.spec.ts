import {test} from "@playwright/test";
import { loginOrangePage } from "../pages/loginOrangePage.spec";
import loginData from "../test-data/loginData.json"

test.describe("login the orange hrm wesbite ", async ()=>{
    test.beforeEach(async ({page})=>{
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    })
    test("login the orange hrm wesbite with vaild credentials", async ({page})=>{
        const loginOrange = new loginOrangePage(page);
        await loginOrange.enterUserName(loginData.OrangeHRM.username);
        await loginOrange.EnterUserPass(loginData.OrangeHRM.password);
        await loginOrange.ClickOnLoginBtn();
    })
    test.afterEach(async ({page})=>{
        page.close();
    })
})