import {test, expect} from '@playwright/test'

test("mixx locator test suite", async ({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form')
    await page.getByLabel('First Name').fill('kartik')
    await page.getByLabel('Male').check()
    await page.getByRole('radio', {name : 'Male'}).check()
})    