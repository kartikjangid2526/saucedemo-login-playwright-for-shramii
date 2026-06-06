import {test} from '@playwright/test';

test('check the elements is checked or unchecked', async ({page}) => {
    await page.goto('https://vinothqaacademy.com/alert-and-popup/')
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.dismiss();
    })
    await page.click(`//button[normalize-space()='Confirm Alert Box']`);
})