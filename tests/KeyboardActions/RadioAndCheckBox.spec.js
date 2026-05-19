import { expect, test } from "@playwright/test";
test("Radio Button ", async ({ page }) => {

    await page.goto('https://demoapps.qspiders.com/ui/radio');

    await page.locator('//input[@value="cod"]').click();
    await page.waitForTimeout(3000);

    let a = await page.locator('//input[@value="cod"]').isChecked();
    console.log(a);

    //  await expect(await page.locator('//input[@value="cod"]')).toBeChecked();


    await expect(await page.locator('//input[@value="cod"]').isChecked()).toBeFalsy();

})

test.only("check Box", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/checkbox");

    await page.locator('//span[text()="WhatsApp"]/parent::div[@class="flex gap-2"]/descendant::input ').check();
    await expect(page.locator('//span[text()="WhatsApp"]/parent::div[@class="flex gap-2"]/descendant::input ')).toBeChecked();
    await page.waitForTimeout(3000);
    await page.locator('//span[text()="WhatsApp"]/parent::div[@class="flex gap-2"]/descendant::input ').uncheck();
    await page.waitForTimeout(3000);

    await expect( await page.locator('//span[text()="WhatsApp"]/parent::div[@class="flex gap-2"]/descendant::input ').isChecked()).toBeFalsy();
})