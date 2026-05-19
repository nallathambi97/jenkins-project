import { test } from "@playwright/test";
test("webelemebtMethods", async ({ page }) => {

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator("#name").fill("nallathambi");
    console.log("=====getting name text useing inputvalue()========");

    let nameText = await page.locator("#name").inputValue();
    await page.locator("#email").fill("nallathambi@gmail.com");
    await page.locator("#password").fill("nalla@123");
    await page.locator("//button[text()='Register']").click();

    console.log("======getting text using innerText=======");
    let innertext = await page.locator("//h1[.='Register']").innerText();

    console.log(innertext);

    console.log("======getting text using textContent()=======");
    let textcontent = await page.locator("//section[.='Button']").innerText();
    console.log(textcontent);
    console.log("=======getting multiple value using allTextContent()========");
   let allText= await page.locator("//section[@class='poppins text-[14px]']").allTextContents();
    console.log(allText);
    

})//section[.='Button']