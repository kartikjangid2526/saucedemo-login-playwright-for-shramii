import { test, expect } from '@playwright/test';

// test('date paker', async ({ page }) => {
//     await page.goto('https://www.lambdatest.com/selenium-playground/bootstrap-date-picker-demo');
//     //let date = new Date();
//     let date = '2023-10-01'; // Set a specific date for testing

//     //await page.fill("//input[@id='birthday']","" + date.toISOString().split('T')[0]);
//     await page.fill("//input[@id='birthday']", date);
//     await page.waitForTimeout(2000);

// });

 test('Date Picker 2', async ({ page }) => {
    await page.goto('https://www.lambdatest.com/selenium-playground/bootstrap-date-picker-demo');
    
    await page.click("//input[@placeholder='Start date']")

    let mmYY = page.locator("(//th[@class='datepicker-switch'])[1]") 
    let prev = page.locator("//div[@class='datepicker-days']//th[@class='prev'][normalize-space()='«']")
    let next = page.locator("//div[@class='datepicker-days']//th[@class='next'][normalize-space()='»']")  
     
    await prev.click();
    await page.click('//td[@class ="day"][text ()="4"]');
    await page.waitForTimeout(2000);
 })
