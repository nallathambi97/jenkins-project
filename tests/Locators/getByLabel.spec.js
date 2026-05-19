import { test } from "@playwright/test";
test("getBylabel", async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/login");
    // page.getByLabel()
    console.log("here we are checking partial text and exact text");

    await page.getByLabel("Email", { exact: false }).fill("nalla@gmail.com");

    //getByplaceholder()
    console.log("----------using getbypalceholder method----------");
    
    await page.getByPlaceholder("Search store").fill("computes");

    //getByText()
    console.log("-------getbyText----------");
    await page.getByText("Electronics", {exact:true}).click();


    //getByAltText()
    console.log("-------- using getByAltText --------");
    await page.getByAltText("nopCommerce demo store",{exact:true}).click();

    


})