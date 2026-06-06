import { test, expect } from '@playwright/test';

test('Navigation buttons on home page', async ({ page }) => {
  await page.goto('http://tutorialsninja.com/demo');
  await page.setViewportSize({ width: 1920, height: 1080 });

  // Desktops > Mac (1)
  await page.hover('text=Desktops');
  await page.waitForLoadState();
  await page.click('text=Mac (1)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Desktops > PC (0)
  await page.hover('text=Desktops');
  await page.waitForLoadState();
  await page.click('text=PC (0)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Laptops & Notebooks > Macs (0)
  await page.hover('text=Laptops & Notebooks');
  await page.waitForLoadState();
  await page.click('text=Macs (0)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Laptops & Notebooks > Windows (0)
  await page.hover('text=Laptops & Notebooks');
  await page.waitForLoadState();
  await page.click('text=Windows (0)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Components > Mice and Trackballs (0)
  await page.hover('text=Components');
  await page.waitForLoadState();
  await page.click('text=Mice and Trackballs (0)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Components > Monitors (2)
  await page.hover('text=Components');
  await page.waitForLoadState();
  await page.click('text=Monitors (2)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Components > Printers (0)
  await page.hover('text=Components');
  await page.waitForLoadState();
  await page.click('text=Printers (0)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Components > Scanners (0)
  await page.hover('text=Components');
  await page.waitForLoadState();
  await page.click('text=Scanners (0)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Components > Web Cameras (0)
  await page.hover('text=Components');
  await page.waitForLoadState();
  await page.click('text=Web Cameras (0)');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Tablets
  await page.click('text=Tablets');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Software
  await page.click('text=Software');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Phones & PDAs
  await page.click('text=Phones & PDAs');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Cameras
  await page.click(`//a[normalize-space()='Cameras']`);
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // MacBook
  await page.click('text=MacBook');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // iPhone
  await page.click('text=iPhone');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Apple Cinema 30"
  await page.click('text=Apple Cinema 30"');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();

  // Canon EOS 5D
  await page.click('text=Canon EOS 5D');
  await page.waitForLoadState();
  await page.goBack();
  await page.waitForLoadState();
});
