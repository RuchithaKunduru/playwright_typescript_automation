import { test, expect } from '@playwright/test';

test('Youtube Codegen Test', async ({ page }) => { 
  
  test.setTimeout(120000);

  await page.goto('https://www.youtube.com/',{waitUntil: 'domcontentloaded', timeout:60000});

  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('iphone 17 pro');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.getByRole('link', { name: 'iPhone 17 Pro | The Ultimate Pro | Apple' }).first().click();
  await expect(page.getByRole('heading', { name: 'iPhone 17 Pro | The Ultimate Pro | Apple', level: 1 })
  ).toBeVisible({ timeout: 60000 });

  await page.getByLabel('Search by voice').hover();



});