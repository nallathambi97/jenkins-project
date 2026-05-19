import { test, expect } from "@playwright/test";
import path from "path";
test.only("file  uploads", async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#singleFileInput').setInputFiles('C:/Users/nallathambi p/Downloads/Nallathambi (1).pdf');
    console.log(__dirname);

    await page.getByRole('button', { name: 'Upload Single File' }).click();
    // it will remove the attached files
    await page.locator('#singleFileInput').setInputFiles([]);
// upload multiple files
    await page.locator('#multipleFilesInput').setInputFiles(['C:/Users/nallathambi p/Downloads/Nallathambi (1).pdf', 'C:/Users/nallathambi p/Downloads/Nallathambi.pdf']);
    await page.getByRole('button', { name: 'Upload Multiple Files' }).click();
    await page.waitForTimeout(3000);
    await page.locator('#multipleFilesInput').setInputFiles([])
    //await expect (await page.locator('#Upload Multiple Files').textContent()).toContain('Multiple files selected:');
})
test("upload files", async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#singleFileInput').setInputFiles(path.join(__dirname, '../testData/data.json'));
    console.log(__dirname);
})