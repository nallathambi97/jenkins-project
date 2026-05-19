import { test, expect, firefox, webkit, chromium } from "@playwright/test";

test("browser controls", async () => {

    let browsers = await firefox.launch();

    let context = await browsers.newContext();
    let page = await context.newPage();

    await page.goto("https://www.google.com")
    
    //page.url
    let url = await page.url();
    console.log("page url ");
    
    console.log(url);

    //particular page 
    let title = await page.title();
    console.log("page title ");
    //cookies
    let cookie = await context.cookies();
    console.log("context cookies");

    console.log(cookie);

    console.log(title);

    let tSize = page.viewportSize();
    console.log(tSize);

    let size = await page.setViewportSize({ width: 1000, height: 850 });
    console.log(size);

})
