import {test, expect} from '@playwright/test'
import { SearchItem } from '../Page/SearchItem_PAGE';

test.describe('Homepage Test Suite', () => {
    test.beforeEach('Navigate to the website', async ({ page }) => {
        await page.goto('https://automationexercise.com/')
    })

    test('Search for an item and click on it', async ({ page }) => {
        const searchItem = new SearchItem(page);
        await searchItem.click_Production();
        await searchItem.enter_Searchbox('Blue Top');
        await searchItem.click_SearchButton();
        await searchItem.click_mainItem();
    });

    test('verify the search results', async ({ page }) => {
        const searchItem = new SearchItem(page);
        await searchItem.click_Production();
        await searchItem.enter_Searchbox('Blue Top');
        await searchItem.click_SearchButton();
        await expect(page.locator(`//div[@class='productinfo text-center']//p[contains(text(),'Blue Top')]`)).toBeVisible();
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    })

})
