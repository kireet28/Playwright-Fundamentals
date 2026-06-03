import {test, expect} from "@playwright/test";

test("keyboard tests", async({page})=>{
await page.goto("https://www.toptal.com/developers/keycode");

page.keyboard.press("ArrowLeft");
page.keyboard.press("D");
page.screenshot({path: 'A.png'});
    await page.keyboard.press('A');
    await page.screenshot({ path: 'B.png' });
    await page.keyboard.press('ArrowLeft');
    await page.screenshot({ path: 'ArrowLeft.png' });
    await page.keyboard.press('Shift+O');
    await page.screenshot({ path: 'O.png' });


    await page.keyboard.up("Shift");
    await page.keyboard.down("Shift");


await page.waitForTimeout(4000);


});

