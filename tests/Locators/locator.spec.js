import { test, expect, firefox } from "@playwright/test";
test("locator", async({browserName,browser})=>{
let browsers=await firefox.launch();
let context=await browsers.newContext();
let page=await context.newPage();
await page.goto("https://practicetestautomation.com/practice-test-login/");

await page.locator("input#username").fill("student");
await page.locator("input#password").fill("Password123");
await page.locator("//button[.='Submit']").click();
console.log(browserName);


});