import { expect, test } from '@playwright/test';

test('handeling windows ', async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/windows")
    

  const [newpage] = await Promise.all([
    page.waitForEvent('popup'),
    await page.getByRole('link', {name: 'Click Here'}).click()
  ])
    await newpage.waitForLoadState()
    await newpage.getByRole('heading', {name: 'New Window'}).waitFor()

    const title = await newpage.getByRole('heading', {name: 'New Window'}).textContent()
    expect(title).toBe('New Window')

    console.log("Title of new page is : ",await newpage.title())

})