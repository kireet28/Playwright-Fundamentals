import { test, expect } from '@playwright/test';

test("verify the title of the page app.vwo.com", async ({page}) => {
    
    await page.goto("https://app.vwo.com/");
    await expect(page).toHaveTitle("Login - VWO");

});