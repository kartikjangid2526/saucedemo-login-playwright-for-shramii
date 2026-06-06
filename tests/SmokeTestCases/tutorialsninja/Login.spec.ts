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
  await page.waitForTimeout(2000)
 });