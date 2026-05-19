import { test } from "@playwright/test";
import { permission } from "node:process";
test("notification popup", async ({ browser }) => {

    let context = await browser.newContext({ permissions: ['notifications'] });
    let page = await context.newPage();
    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0');

    await page.getByRole('button', { name: 'Notification' }).click();

    //validate the permission......
    let result = await page.evaluate(() => {
        return Notification.requestPermission();
    })
    console.log(`permission : ${result}`);

// denied the perimissions
    await context.clearPermissions();
    let result2 = await page.evaluate(() => {
        return Notification.requestPermission();
    })
    console.log(`permission : ${result2}`);
})