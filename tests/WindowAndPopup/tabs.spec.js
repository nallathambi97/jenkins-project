import { test, expect } from "@playwright/test";
test("handling windows", async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://www.amazon.in/s?k=laptop&crid=24TI4ZKMZI55M&sprefix=%2Caps%2C358&ref=nb_sb_ss_recent_3_0_recent');


    let [page2] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//h2[@class="a-size-medium a-spacing-none a-color-base a-text-normal"])[1]').click()
    ]);
    //  await page2.getByRole('button', { name: 'Add to Shopping Cart' }).click();

    console.log(page2.url());
    await page2.locator('(//input[@title="Add to Shopping Cart"])[2]').click({ force: true });
    await expect(page2.url()).not.toBe('https://www.amazon.in/s?k=laptop&crid=24TI4ZKMZI55M&sprefix=%2Caps%2C358&ref=nb_sb_ss_recent_3_0_recent')

    await page.waitForTimeout(3000);
})
test.only("handle multiple window", async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://demoapps.qspiders.com/ui/browser?sublist=0');

    let [window] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//h2[.='Watches']/following-sibling::button[.='view more']").click()
    ]);
    await window.locator("//button[.='Add to Cart']").click();
    await expect(window.url()).not.toBe('https://demoapps.qspiders.com/ui/browser?sublist=0');
      await page.waitForTimeout(3000);
})