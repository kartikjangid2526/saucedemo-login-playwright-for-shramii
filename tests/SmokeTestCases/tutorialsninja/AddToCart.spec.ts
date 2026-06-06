import { test, expect } from '@playwright/test';

test.only('has title', async ({ page }) => {
  await page.goto('https://tutorialsninja.com/demo');
  await page.locator(`//span[normalize-space()='My Account']`).click()
  await page.waitForLoadState()
  await page.locator(`//a[normalize-space()='Login']`).click()
  await page.waitForLoadState()
  await page.locator(`//input[@id='input-email']`).fill('Kartikjangid2526s@gmail.com')
  await page.waitForLoadState()
  await page.locator(`//input[@id='input-password']`).fill('kartik@123')
  await page.waitForLoadState()
  await page.locator(`//input[@value='Login']`).click()
  await page.waitForLoadState()
  await page.locator(`//input[@placeholder='Search']`).fill('MacBook');
  await page.waitForLoadState()
  await page.locator(`//i[@class='fa fa-search']`).click();
  await page.waitForTimeout(2000)
  await page.locator(`//h4//a[normalize-space()='MacBook']`).click();
  await page.waitForTimeout(2000)
  await page.locator(`//button[@id='button-cart']`).click();
  await page.waitForLoadState()
});