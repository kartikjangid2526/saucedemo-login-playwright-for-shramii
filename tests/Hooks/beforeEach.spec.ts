import {test, expect} from '@playwright/test'

test.beforeAll(async () => {
    console.log('All tests starting');
})    
test.beforeEach(async ({page}) => {
    await page.goto('https://demoqa.com/')
})

test("check the title of the page", async ({page})=>{
    await expect(page).toHaveTitle(/demosite/)
})

test.afterEach(async ({page})=>{
    await page.close()
})

test.afterAll(async () => {
    console.log('All tests finished');
});
