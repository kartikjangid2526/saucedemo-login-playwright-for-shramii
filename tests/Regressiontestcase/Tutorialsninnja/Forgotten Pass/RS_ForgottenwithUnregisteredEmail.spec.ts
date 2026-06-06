    import { test, expect } from '@playwright/test';
    
    test.only('has title', async ({ page }) => {
      await page.goto('https://tutorialsninja.com/demo');
      await page.locator(`//span[normalize-space()='My Account']`).click()
      await page.waitForLoadState()
      await page.locator(`//a[normalize-space()='Login']`).click()
      await page.waitForLoadState()
      await page.locator(`//div[@class='form-group']//a[normalize-space()='Forgotten Password']`).click()
      await page.waitForLoadState()
      await page.locator(`//input[@id='input-email']`).fill('abcd@gmail.com')
      await page.waitForLoadState()       
      await page.locator(`//input[@value='Continue']`).click()  
      await page.waitForTimeout(2000)
      const errorMessage = await page.locator(`//div[@class='alert alert-danger alert-dismissible']`).textContent();
      expect(errorMessage).toContain('Warning: The E-Mail Address was not found in our records!');

     });