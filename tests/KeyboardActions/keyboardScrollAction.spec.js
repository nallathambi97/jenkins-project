import { test } from "@playwright/test";
test("keyboard Actions", async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/?scenario=1')
    //await page.locator("#name").type('nallathambi');

    await page.locator("#name").click();
    //using insertKeyword
    await page.keyboard.insertText("nallathambi");
    await page.keyboard.down('Space');
    await page.keyboard.up('Space');
    await page.keyboard.insertText('P')

    await page.waitForTimeout(3000);

    await page.keyboard.press("Tab");

    await page.keyboard.insertText('nallatha@gmail.com');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
    // await page.keyboard.press('Control+');
    await page.keyboard.press("Tab");
    await page.keyboard.press('Control+V');
})
test.only("scroll to page using keyboard", async ({ page }) => {
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000);

    // for (let i = 1; i <= 10; i++) {
    //     await page.keyboard.press('ArrowDown');

    // }
    //  await page.waitForTimeout(3000);
})