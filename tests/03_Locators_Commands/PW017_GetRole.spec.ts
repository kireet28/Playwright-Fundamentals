import {test, expect} from "@playwright/test";

test("Automating Cura Appointment booking", async ({page}) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    await page.getByRole("link",{name: "Make Appointment"}).click();
    expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/profile.php#login");
    await page.getByLabel('Username').fill("John Doe");
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button",{name: "Login"}).click();
    await expect(page).toHaveURL("https://katalon-demo-cura.herokuapp.com/#appointment");

});