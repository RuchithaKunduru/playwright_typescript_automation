import { test, expect } from '@playwright/test';

test('Capture Screenshots in Playwright', async ({ page }) => {

    // Navigate to URL'
    await page.goto('https://www.youtube.com/playlist?list=PLUeDIlio4THGAbHThPbRmPXqSQGPL1Gyy');
    
    // Element Screenshot
    await page.locator('#page-header-container').screenshot({ path: './screenshots/ElementScreenshot.png' });

    //Page Screenshot
    await page.screenshot({ path: './screenshots/PageScreenshot.png'});

    //Full Page Screenshot
    await page.screenshot({ path: './screenshots/FullPageScreenshot.png' });

});