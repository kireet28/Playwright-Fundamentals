import {test, expect} from '@playwright/test';

test.describe('dropdown handling', () => {
    test('Select Dropdown Option', async ({ page }) => {
        await page.goto("https://the-internet.herokuapp.com/dropdown");
        await page.locator("#dropdown").click();
        page.selectOption("#dropdown", "Option 1");

           await page.waitForTimeout(5000);
    })
    });