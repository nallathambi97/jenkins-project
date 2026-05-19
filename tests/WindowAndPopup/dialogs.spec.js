import { expect, test } from "@playwright/test";
test("handling the dialogs", async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://testautomationpractice.blogspot.com/');

    // await page.on('dialog',async(dialog)=>{
    // await dialog.accept();
    // })

    page.on('dialog', async (dialog) => {
        if (dialog.type() == 'alert') {
            await dialog.accept();
        }
        else if (dialog.type() == 'confirm') {
            dialog.accept();

        }
        else if (dialog.type() == 'promt') {
            if (dialog.defaultValue() == 'tom') {
                console.log(await dialog.defaultValue());

            } else {
                await dialog.accept('tom');
            }
        }


    })
    await page.getByRole('button', { name: 'Confirmation Alert' }).click();
    await expect((await page).locator('#demo')).toContainText('OK')
})