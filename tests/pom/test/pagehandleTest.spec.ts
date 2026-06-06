import { test } from '@playwright/test';
import { AlertAcceptPage } from '../pages/pagehandle1page.spec';

test.describe('Page Handle Test Suite', () => {

    test.beforeEach(async ({ page }) => {
        const pageHandle = new AlertAcceptPage(page);
        await pageHandle.goto();
    })

    test('Verify Page Handle Functionality', async ({ page }) => {
        const pageHandle = new AlertAcceptPage(page);
        await pageHandle.switchWindowAndVerifyTitle();      
    })

    test.afterEach(async ({ page }) => {
        page.close();
    })
});