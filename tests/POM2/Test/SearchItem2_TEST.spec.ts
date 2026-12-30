import {test, expect} from '@playwright/test';
import login2data from '../Test-data2/login2data.json';
import { SearchItem2 } from '../Page/SearchItem2_Page';

test.describe('Homepage Test Suite', () => {
    test.beforeEach('Navigate to the website', async ({ page }) => {
        await page.goto('https://automationexercise.com/')
    })

    test('Search for an item and click on it', async ({ page }) => {
        const searchItem = new SearchItem2(page);
        await searchItem.click_Production();
        
    });
    test('verify the items in the search results', async ({ page }) => {
        const searchItem = new SearchItem2(page);
        const itemsToSearch = Object.values(login2data['Search Items']);

        for (const item of itemsToSearch) {
            await searchItem.click_Production();
            await searchItem.enter_Searchbox(item);
            await searchItem.click_SearchButton();
            await expect(page.getByText(item, { exact: true }).first()).toBeVisible();
        }
    })
    

    test.afterEach(async ({ page }) => {
        await page.close();
    })

})