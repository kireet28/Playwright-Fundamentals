import {test, expect} from "@playwright/test";

test("simple goto-uses load by default", async ({page})=>{

await page.goto("https://app.vwo.com/", {waitUntil: "networkidle"});
let title = await page.title();
console.log("Title:", title);
await page.waitForLoadState("networkidle");
let url = await page.url();
console.log("Current URL:", url);
expect(url).toContain("https://app.vwo.com");
console.log("URL verified");

});

test("navigate with custom referer", async ({ page }) => {
    // Tell the server "user came from Google"
    await page.goto("https://app.com/landing", {
        referer: "https://google.com/search?q=testing+academy"
    });

    console.log("Page loaded with Google as referer");
    console.log("URL:", page.url());
});