import { test } from '@playwright/test';
import { AlertAcceptPage } from '../pages/AlertAcceptPage.spec';

test.describe('Alert Accept Test', () => {

    test.beforeEach(async ({ page }) => {
        const alertAcceptPage = new AlertAcceptPage(page);
        await alertAcceptPage.goto();
    })

    test("Accpect js alert popup", async ({ page }) => {
        const alertAcceptPage = new AlertAcceptPage(page);
        await alertAcceptPage.clickAlertButtonAndAccept();
    })

    test("Dismiss js alert popup", async ({ page }) => {
        const alertAcceptPage = new AlertAcceptPage(page);
        await alertAcceptPage.clickAlertButtonAndDismiss();
    })

    test("Accept js prompt alert popup with input text", async ({ page }) => {
        const alertAcceptPage = new AlertAcceptPage(page);
        await alertAcceptPage.clickAlertButtonAndAcceptPrompt("kartk jangid");
        await page.waitForTimeout(2000);
        await alertAcceptPage.verifyPromptInputText("kartk jangid");        
    })

    test.afterEach(async ({ page }) => {
        page.close();
    })
})