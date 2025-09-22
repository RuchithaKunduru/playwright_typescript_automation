import { test, expect } from '@playwright/test';

test('Handling IFrame', async ({ page }) => {
    await page.goto("https://jqueryui.com/droppable/");

    const iframe = page.frameLocator('[class="demo-frame"]');
    //drag and drop element
    const dragElement = iframe.locator('[id="draggable"]');
    const dropElement = iframe.locator('[id="droppable"]');

    await dragElement.dragTo(dropElement);
});


