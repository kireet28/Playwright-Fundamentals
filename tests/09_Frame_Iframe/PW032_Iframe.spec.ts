import {test, expect, FrameLocator} from "@playwright/test";


test.describe("iframes handling", ()=> {

test("frames and iframes handling", async ({page})=>{

await page.goto("https://app.thetestingacademy.com/playwright/frames/");

let vehicleframe : FrameLocator = await page.frameLocator("#frame-one");
await vehicleframe.locator("#RESULT_TextField-1").fill("Honda");
await vehicleframe.locator("#RESULT_TextField-2").fill("kireet");
await vehicleframe.locator("#RESULT_TextField-3").fill("4412");
await vehicleframe.locator("#RESULT_RadioButton-1").selectOption("Sedan");
await vehicleframe.locator("#RESULT_TextField-4").fill("2022");
await vehicleframe.locator("#RESULT_TextArea-1").fill("Good bike");
await vehicleframe.getByText("Submit registration", {exact:true}).click();

const OutputLocator = await vehicleframe.locator("#vehicle-output");

    await expect(OutputLocator).toContainText('"vehicleName": "Honda"');
    await expect(OutputLocator).toContainText('"ownerName": "kireet"');
    await expect(OutputLocator).toContainText('"regNumber": "4412"');

});





});