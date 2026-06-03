import {test, expect} from '@playwright/test';

test("Drag and drop", async({page})=>{
 
await page.goto("https://the-internet.herokuapp.com/drag_and_drop");
const coloumnA= page.locator("#column-a");
const coloumnB= page.locator("#column-b");

await expect(coloumnA).toHaveText("A");
await expect(coloumnB).toHaveText("B");

//dragTo() is the existing fucntion to be used 

await coloumnA.dragTo(coloumnB);

await expect(coloumnA).toHaveText("B");
await expect(coloumnB).toHaveText("A");

await page.waitForTimeout(4000);

})