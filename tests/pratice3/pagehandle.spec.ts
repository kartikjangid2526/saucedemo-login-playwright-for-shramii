import { test } from '@playwright/test';

test('handle new tab', async ({ page }) => {
    await page.goto('https://vinothqaacademy.com/multiple-windows/')
    const [newtab] = await Promise.all([
        page.waitForEvent('popup'),
        page.click(`//button[.='New Browser Tab']`)
    ])
    const inputname = await newtab.locator(`//input[@id='nameInput']`)
    await inputname.fill('John Doe')
    const inputemail = await newtab.locator(`//input[@id='emailInput']`)
    await inputemail.fill(`john.doe@example.com`)
    const inputlocation = await newtab.locator(`//input[@id="locationInput"]`)
    await inputlocation.fill(`New York`)
    const inputdepartment = await newtab.locator(`//input[@id="departmentInput"]`)
    await inputdepartment.fill(`Management`)
    await newtab.keyboard.press('Enter')
    await newtab.click(`//td[normalize-space()='John Doe']/ancestor::tr/td/input`)
    await newtab.click(`//button[@id='deleteBtn']`)
    await newtab.waitForTimeout(3000)
    await newtab.click(`//button[@id='deleteBtn']`)
    await newtab.click(`//button[@id='addBtn']`)
    inputname.fill('kartik jangid')
    inputemail.fill('Kartikjangid2526s@gmailcom')       
    inputlocation.fill('India')
    inputdepartment.fill('QA')
    await newtab.click(`//button[@id='addBtn']`)
    await newtab.waitForTimeout(3000)
 
})
