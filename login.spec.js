const { test, expect } = require('@playwright/test');

test('login Automation', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  console.log('login page opened');

  await page.locator('#username').fill('tomsmith');
  console.log('username entered');

  await page.locator('#password').fill('SuperSecretPassword!');
  console.log('password entered');

  await page.locator('button[type="submit"]').click();
  console.log('login button clicked');

  await expect(page.locator('#flash')).toBeVisible();
  console.log('Successful message verified');

  await expect(page.locator('a[href="/logout"]')).toBeVisible();
  console.log('Logout button verified');
  console.log('login Automation completed successfully');

  await page.waitForTimeout(10000);
});