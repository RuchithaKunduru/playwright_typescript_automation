import { test, expect } from '@playwright/test';

test('Create New Facebook Account', async ({ page }) => {

    await page.goto("https://www.facebook.com/");
    await page.getByRole('button', {name: 'Create new account'}).click();
    await page.getByRole('textbox', { name: 'First name' }).fill('Ruchitha');
    await page.getByRole('textbox', { name: 'Surname' }).fill('Kunduru');
    await page.getByLabel('Day').selectOption('26');
    await page.getByLabel('Month').selectOption('Apr');
    await expect(page.locator('#month > option')).toHaveText(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);
    await page.getByLabel('Year').selectOption('2002');
    await page.getByRole('radio', { name: 'Female' }).click();
    await page.getByRole('textbox', { name: 'Mobile number or email address' }).fill('9381390038');
    await page.getByRole('textbox', { name: 'New password' }).fill('Facebook@26');
    await page.getByRole('button', {name: 'Sign Up'}).click();

    

});