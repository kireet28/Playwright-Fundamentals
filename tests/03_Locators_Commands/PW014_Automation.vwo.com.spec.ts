import {test, expect} from "@playwright/test";

test ("Automating app .wwo.com login error", async ({page})=>{
await page.goto("https://app.vwo.com/#login");

let username=page.locator("#login-username");
let password=page.locator("#login-password");
let submit=page.locator("#js-login-btn");

await username.fill("admin");
await password.fill("pass123");
await submit.click();

console.log("All tests are completed");

let errormessage=page.locator("#js-notification-box-msg");
await expect(errormessage).toContainText("Your email, password, IP address or location did not match");

});