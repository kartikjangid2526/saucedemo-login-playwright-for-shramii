import { test } from '@playwright/test';
import logindata2 from '../test-data2/logindata2.json';


for (const data of logindata2.test_data) {
    test(`login test with bulk data : ${data.username}`, async ({page})=>{
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        await page.locator(`//input[@placeholder='Username']`).fill(data.username)
        await page.locator(`//input[@placeholder='Password']`).fill(data.password)
        await page.locator(`//button[normalize-space()='Login']`).click()

    })
}