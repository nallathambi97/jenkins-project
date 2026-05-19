import { test } from "@playwright/test";
import fs from "fs";
let dataFile = fs.readFileSync("C:/Users/nallathambi p/OneDrive/Desktop/Playwright/testData/data.json");
let data = JSON.parse(dataFile);


test("read data from json", async ({ page }) => {
    await page.goto(data.url);
    await page.locator("input#username").fill(data.username)
    await page.locator("input#password").fill(data.password)
    await page.getByRole("button", { name: 'Submit' }).click();
    let title = await page.title();
    //console.log(title);
if (title=="Logged In Successfully | Practice Test Automation"){
    console.log("it is valid credentials");
    
}else{
    console.log("it is invalid credentials");
    
}
})

let dataFiles = fs.readFileSync("C:/Users/nallathambi p/OneDrive/Desktop/Playwright/testData/multipledata.json");
let datas = JSON.parse(dataFiles);


test.only("to pass multiple set of data to app", async({page})=>{

    for (const element of datas) {
        let url=element.url;
        let u=element.username;
        let p=element.password;
        await page.goto(url);
        await page.locator("input#username").fill(u)
    await page.locator("input#password").fill(p)
    await page.getByRole("button", { name: 'Submit' }).click();
    let title = await page.title();
if (title=="Logged In Successfully | Practice Test Automation"){
    console.log("it is valid credentials");
    
}else{
    console.log("it is invalid credentials");
    
}

    }
})