import {test} from '@playwright/test';

test('send message to prompt alert and accept', async ({page}) => {
    await page.goto('https://vinothqaacademy.com/alert-and-popup/')
    page.on('dialog', async dialod =>{
        console.log(dialod.message());
        await dialod.accept('Welcome to Vinoth QA Academy');
    })
    await page.click(`//button[normalize-space()='Prompt Alert Box']`);
})