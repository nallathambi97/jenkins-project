import { test } from "@playwright/test";
import fs from "fs";
let dataFile = fs.readFileSync("C:/Users/nallathambi p/OneDrive/Desktop/Playwright/testData/data.json", "utf-8");
let data = JSON.parse(dataFile);
//same credentials diff logic multiple times
test.describe("grouping the test", async (params) => {
    let url = data.url;
    let usn = data.username;
    let pwd = data.password;

    test("group the first test ", async ({ page }) => {

        await page.goto(url);
        await page.locator("input#username").fill(usn);
        await page.locator("input#password").fill(pwd);
        await page.getByRole("button", { name: "Submit" }).click();
        let title = await page.title();

        if (title == "Test Login | Practice Test Automation") {
            console.log("valid credentials");

        } else {
            console.log("invalid credentials");

        }
    })
    //same credentials diff logic 
    test("group the second test ", async ({ page }) => {

        await page.goto(url);
        await page.locator("input#username").fill(usn);
        await page.locator("input#password").fill(pwd);
        await page.getByRole("button", { name: "Submit" }).click();
        let title = await page.title();

        if (title == "Test Login | Practice Test Automation") {
            console.log("valid credentials");

        } else {
            console.log("invalid credentials");

        }
    })
    //same credentials but diff scenario
    test("group the third test ", async ({ page }) => {

        await page.goto(url);
        await page.locator("input#username").fill(usn);
        await page.locator("input#password").fill(pwd);
        await page.getByRole("button", { name: "Submit" }).click();
        let title = await page.title();

        if (title == "Test Login | Practice Test Automation") {
            console.log("valid credentials");

        } else {
            console.log("invalid credentials");

        }
    })
})