import { test, expect } from "@playwright/test"

test("count link on page ", async ({browser})=>{
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.google.com");
    let count = await page.locator('a').count();
    console.log(count);


});
