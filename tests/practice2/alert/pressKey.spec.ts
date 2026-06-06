import {test } from '@playwright/test';
import { time } from 'console';

test('pres key alert', async ({page})=>{
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/login')    
    await page.fill('input[name="email"]','kartik');
    await page.keyboard.press('Control+A');
    await page.waitForTimeout(8000);
})