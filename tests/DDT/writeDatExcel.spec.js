import { test } from "@playwright/test";
import excel from "exceljs";
import path from "path";

test("to write data from ecxel", async ({ page }) => {

    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname, "../../testData/exceldata.xlsx"))
    let sheet = book.getWorksheet("Sheet3");
    if (!sheet) {
        sheet = book.addWorksheet("Sheet3")
    }
    sheet.getRow(1).getCell(1).value = 'hello playwright';

    await book.xlsx.writeFile(path.join(__dirname, "../../testData/exceldata.xlsx"));

})
test.only("to write data from appl to excel", async ({ page }) => {
    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname, "../../testData/exceldata.xlsx"));
    let sheet = book.getWorksheet("Sheet5");
    if (!sheet) {
        sheet = book.addWorksheet("Sheet5");
    }
    await page.goto("https://www.amazon.in/");
    await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill("shoes")
    await page.waitForSelector('//div[@class="s-suggestion-container"]');
    let alloptions = await page.locator('//div[@class="s-suggestion-container"]').allTextContents();

    for (const element of alloptions) {
        let data = alloptions.indexOf(element)
        sheet.getRow(1).getCell(data + 1).value = element;


    }
    await book.xlsx.writeFile(path.join(__dirname, "../../testData/exceldata.xlsx"))
    // await page.getByRole('button', { name: 'Go', exact: true }).click();
})

test.only("to write data from appl to excel using for loop", async ({ page }) => {
    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname, "../../testData/exceldata.xlsx"));
    let sheet = book.getWorksheet("Sheet5");
    if (!sheet) {
        sheet = book.addWorksheet("Sheet5");
    }
    await page.goto("https://www.amazon.in/");
    await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill("shoes")
    await page.waitForSelector('//div[@class="s-suggestion-container"]');
    let alloptions = await page.locator('//div[@class="s-suggestion-container"]').allTextContents();

    for (let i = 0; i <= alloptions.length; i++) {

        sheet.getRow(i + 1).getCell(1).value = alloptions[i];


    }
    await book.xlsx.writeFile(path.join(__dirname, "../../testData/exceldata.xlsx"))
    // await page.getByRole('button', { name: 'Go', exact: true }).click();
})