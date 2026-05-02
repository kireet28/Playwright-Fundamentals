import {test, expect} from "@playwright/test";

test("Automating Cura Appointment booking", async ({page}) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    let makeappointment=page.locator("#btn-make-appointment");
    await makeappointment.click();
    expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/profile.php#login");
    let username=page.locator("#txt-username");
    let password=page.locator("#txt-password");
    let Login=page.locator("#btn-login");

    await username.fill("John Doe");
    await password.fill("ThisIsNotAPassword");
    await Login.click();
    await expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/#appointment");

})