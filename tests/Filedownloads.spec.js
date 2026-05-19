import { test } from "@playwright/test";
import path from 'path'
import fs from "fs";

test("download files ", async ({ page }) => {

    let random = Math.floor((Math.random() * 10) + 1);
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0');
    await page.locator('#writeArea').fill('i am going to  dowmload file ');
    await page.locator('#fileName').fill(`newfile ${random}n.txt`);

    // download file 
    let [downloadfile] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download' }).click()
    ]);
    let downloadfolder = "C:/Users/nallathambi p/OneDrive/Desktop/Playwright/dowloadfolder"
    let filename = downloadfile.suggestedFilename();

    // await downloadfile.saveAs(path.join(downloadfolder, downloadfile.suggestedFilename()))
    // await downloadfile.saveAs(path.join(downloadfolder,filename))

    await downloadfile.saveAs(path.join(__dirname, '../dowloadfolder', filename))


})
// without promise we can download the file download
test(" without promise can download the file  ", async ({ page }) => {
    let random = Math.floor((Math.random() * 10) + 1);
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0');
    await page.locator('#writeArea').fill('i am going to  dowmload file ');
    await page.locator('#fileName').fill(`newfile ${random}n.txt`);

    let download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click()
    let downloadfile = await download;
    await downloadfile.saveAs(path.join(__dirname, '../dowloadfolder', downloadfile.suggestedFilename()));

})

test.only(" without promise can download to local syatem ", async ({ page }) => {
    let random = Math.floor((Math.random() * 10) + 1);
    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0');
    await page.locator('#writeArea').fill('i am going to  dowmload file ');
    await page.locator('#fileName').fill(`newfile ${random}n.txt`);

    let download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click()
    let downloadfile = await download;


    let dowloadfolder = 'C:/Users/nallathambi p/OneDrive/Desktop/Resume';
    let filename = downloadfile.suggestedFilename();
    await downloadfile.saveAs(path.join(dowloadfolder, downloadfile.suggestedFilename()));
    let fulpath = path.join(dowloadfolder, filename);
    if (fs.existsSync(fulpath)) {
        console.log(`file exists : ${fulpath}`);

    } else {
        console.log('file is not exists');

    }
})