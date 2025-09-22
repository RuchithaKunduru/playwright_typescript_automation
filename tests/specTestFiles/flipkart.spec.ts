import { test, expect } from '@playwright/test';

test('Flipkart Test', async ({ page }) => {

    // Navigate to URL'
    await page.goto('https://www.flipkart.com/');
    
    // Logo of the page
    await expect(page.getByRole('link', { name: 'Flipkart', exact: true })).toBeVisible();

    // Search for the product
    await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('iphone 17 pro');
    await page.getByRole('textbox', { name: 'Search for Products, Brands' }).press('Enter');

    // Click on the product link
    await page.getByRole('link', { name: 'Apple iPhone 17 Pro (Deep Blue, 512 GB) Currently unavailable Add to Compare' });
    await expect(page.getByRole('link', { name: 'Apple iPhone 17 Pro (Cosmic Orange, 1 TB)'})).toBeVisible();
    
    // Click on Notify Button
    await page.getByRole('button', { name: 'NOTIFY ME' });

});