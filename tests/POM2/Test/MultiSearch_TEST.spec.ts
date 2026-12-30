import {test, expect} from '@playwright/test';
import { SearchItem2 } from '../Page/SearchItem2_Page';
import login2data from '../Test-data2/login2data.json';

test.describe('Multi Search Test Suite', () => {
    test.beforeEach('Navigate to the website', async ({ page }) => {
        await page.goto('https://automationexercise.com/');
    });

    test('Search for multiple items and click on them', async ({ page }) => {
        const searchItem = new SearchItem2(page);
        const itemsToSearch = Object.values(login2data['Search Items']);

        for (const item of itemsToSearch) {
            await searchItem.click_Production();
            await searchItem.enter_Searchbox(item);
            await searchItem.click_SearchButton();
            await expect(page.getByText(item, { exact: true }).first()).toBeVisible();
            await page.getByText(item, { exact: true }).first().click();
        }
    });

    test('verify the search results', async ({ page }) => {
        const searchItem = new SearchItem2(page);
        const itemsToSearch = Object.values(login2data['Search Items']);

        for (const item of itemsToSearch) {
            await searchItem.click_Production();
            await searchItem.enter_Searchbox(item);
            await searchItem.click_SearchButton();
            await expect(page.getByText(item, { exact: true }).first()).toBeVisible();
        }
    });
});
