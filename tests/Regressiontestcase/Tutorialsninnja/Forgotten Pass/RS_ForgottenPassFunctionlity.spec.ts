import { test, expect } from '@playwright/test';

test.only('has title', async ({ page }) => {
  await page.goto('https://tutorialsninja.com/demo');
  await page.locator(`//span[normalize-space()='My Account']`).click()
  await page.waitForLoadState()
  await page.locator(`//a[normalize-space()='Login']`).click()
  await page.waitForLoadState()
  await page.locator(`//div[@class='form-group']//a[normalize-space()='Forgotten Password']`).click()
  await page.waitForLoadState()
  await page.locator(`//input[@id='input-email']`).fill('kartikjangid2526@gmail.com')
  await page.waitForLoadState()       
  await page.locator(`//input[@value='Continue']`).click()  
  await page.waitForTimeout(2000)
  const successMessage = await page.locator(`//div[@class='alert alert-success alert-dismissible']`).textContent();     
  expect(successMessage).toContain('An email with a confirmation link has been sent your email address.');
 });