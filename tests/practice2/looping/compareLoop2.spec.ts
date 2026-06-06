import {test} from '@playwright/test';

test('compare loop', async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    const wesbite_title = "Demo Web Shop"
    if (await page.title() === wesbite_title){
        console.log("Title is correct");
    }else {
        console.log("Title is incorrect");
    }   

})