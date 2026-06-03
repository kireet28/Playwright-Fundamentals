import {test, expect} from "@playwright/test";

test("CSS locators test", async ({ page }) => {
await page.goto("https://awesomeqa.com/css/");

// find how many spans are there first

const allSpans= page.locator("div.first > span");
const count= await allSpans.count();
console.log("Total spans: ", count);

const span1 =await allSpans.first().textContent();
const span2 =await allSpans.nth(1).textContent();
const span3 =await allSpans.nth(2).textContent();
console.log("Span 1: ", span1);
console.log("Span 2: ", span2);
console.log("Span 3: ", span3);


    for (let i = 0; i < count; i++) {
        let span_ith = await allSpans.nth(i).textContent();
        console.log(span_ith);
    }
    

});