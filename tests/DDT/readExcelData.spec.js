import { test } from "@playwright/test";
import { log } from "console";
import excel from "exceljs";
import path, { dirname } from "path";

test.use({ actionTimeout: 7000 });
test("read single data from excel ", async ({ page }) => {

    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname, "../../testData/exceldata.xlsx"));
    let sheet = await book.getWorksheet("Sheet1");
    let data = await sheet.getRow(1).getCell(1).toString();
    //value give the actual data
    let data1 = await sheet.getRow(1).getCell(1).value;
    console.log(data);
    console.log(data1);
})
test("to read multiple data", async ({ page }) => {
    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname, "../../testData/exceldata.xlsx"));
    let sheet = await book.getWorksheet("Sheet1");

    for (let row = 1; row <= sheet.actualRowCount; row++) {

        for (let cell = 1; cell <= sheet.actualColumnCount; cell++) {

            let data = sheet.getRow(row).getCell(cell).toString();
            console.log(data);
        }

    }
    // console.log(data)
})
test.only("pass data to the application", async ({ page }) => {
    let book = await new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname, "../../testData/exceldata.xlsx"));

    let sheet = book.getWorksheet("Sheet2");
    let alldata = [];

    for (let r = 1; r <= sheet.actualRowCount; r++) {
        let row = sheet.getRow(r);
        let url = row.getCell(1).toString();
        let usn = row.getCell(2).toString();
        let pwd = row.getCell(3).toString();
        alldata.push({ url: url, usn: usn, pwd: pwd });

    }
    console.log(alldata);

    for (const element of alldata) {
        console.log(element.url);
        await page.goto(element.url);
        //this waitForEvent wait for  particular event 
        let p1 = page.waitForEvent('popup')
        await page.getByRole("link", { name: 'Small CRM' }).click();

        let page2 = await p1
        await page2.getByRole("link", { name: 'Admin' }).click();

        await page2.locator("#txtusername").fill(element.usn);
        await page2.locator("#txtpassword").fill(element.pwd);
        // await page2.getByRole("button", { name: 'Login' }).click();
        await page.waitForTimeout(5000);
    }

})