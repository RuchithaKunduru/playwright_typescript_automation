import { test, expect } from '@playwright/test';

test('Github Sign In', async ({ page }) => {

  await test.step('Navigate to URL', async()=> {
    await page.goto('https://github.com/');
    await page.getByRole('link', { name: 'Sign in' }).click();
  });

  await test.step('Enter user name and passowrd', async()=> {
    await page.getByRole('textbox', { name: 'username or email' }).click();
    await page.getByRole('textbox', { name: 'username or email' }).fill('Ruchitha');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Ruchi123');
  });

  await test.step('Click on Sign In', async()=> {
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  });

  await test.step('Validate error message', async()=> {
    await expect(page.getByRole('alert')).toContainText("Incorrect username or password");
  });


});