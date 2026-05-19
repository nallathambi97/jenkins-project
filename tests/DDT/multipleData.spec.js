import { test } from "@playwright/test";
import fs from "fs";
import { url } from "inspector";

let dataFile = fs.readFileSync("C:/Users/nallathambi p/OneDrive/Desktop/Playwright/testData/ArrayObj.json");
let data = JSON.parse(dataFile);

test("array of object", async ({ page }) => {
   test.slow()

   for (const d of data.valid) {

      await page.goto(d.url);
      await page.locator("input#username").fill(d.username);
      await page.locator("input#password").fill(d.password);
      await page.getByRole("button", { name: "Submit" }).click();
      let title = await page.title();
      // console.log(title);
      if (title == "Test Login | Practice Test Automation") {
         console.log("valid credentials");

      } else {
         console.log("invalid credentials");

      }
   }

   for (const da of data.invalid) {

      await page.goto(da.url);
      await page.locator("input#username").fill(da.username);
      await page.locator("input#password").fill(da.password);
      await page.getByRole("button", { name: "Submit" }).click();
      let title = await page.title();
      //console.log(title);
      if (title == "Test Login | Practice Test Automation") {
         console.log("valid credentials");

      } else {
         console.log("invalid credentials");

      }
   }

})
// To avaoid code duplication 

test.only("avoid code duplicate", async ({ page }) => {

   for (const key in data) {

      for (const element of data[key]) {

         let url = element.url;
         let usn = element.username;
         let pwd = element.password;

         await page.goto(url);
         await page.locator("input#username").fill(usn);
         await page.locator("input#password").fill(pwd);
         await page.getByRole("button", { name: 'Submit' }).click();
         let title = await page.title();
         
         if (title == "Test Login | Practice Test Automation") {
            console.log("Its a valid credentials");

         } else {
            console.log("invalid credentials");

         }
      }


   }
})