import { test } from "@playwright/test";
import { link } from "node:fs";

test("getByTitle", async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/electronics");
    //await page.getByTitle("Show products in category Camera & photo").first().click();
   // await page .getByRole("link",{name:"Show products in category Camera & photo"}).click();
   await page.getByRole("textbox",{name:"small-searchterms"}).fill("dfgh");

    })