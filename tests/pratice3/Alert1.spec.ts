import {test, expect} from '@playwright/test';

test('check the elements is checked or unchecked', async ({page}) => {
    await page.goto('https://vinothqaacademy.com/alert-and-popup/')
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    })
    await page.click(`//button[normalize-space()='Alert Box']`);

    
})