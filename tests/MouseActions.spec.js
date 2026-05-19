import { test } from "@playwright/test";
test("mouse actions", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");

    await page.locator('//button[@id="btn"]').click();  //left click
    await page.waitForTimeout(3000);
    // await page .locator('//a[.="Right Click"]').click();
    await page.getByRole('link', { name: 'Right Click' }).click();
    // right click
    await page.locator('//button[.="Right Click"]').click({ button: "right" });
    await page.locator('//div[.="Yes"]').click();

    //if we perform shift+click or ctrl+clcik
    // await page.locator('//div[.="Yes"]').click({ modifiers: ["Shift"] });
    // await page.locator('//div[.="Yes"]').click({ modifiers: ["Control"] });


    //double click
    await page.getByRole('link', { name: "Double Click" }).click();
    // await  page.getByRole('button',{name:"Yes"}).dblclick();
    await page.getByRole('button', { name: "Yes" }).click({ clickCount: 2 });
    await page.waitForTimeout(3000);


    //force fully click
    await page.getByRole('link', { name: "Disabled" }).click();
    //  await page.getByRole('button', { name: "Submit" }).dispatchEvent('click');
    //another way
    await page.getByRole('button', { name: "Submit" }).click({ force: true })
    await page.goBack();

    //down and up
    await page.locator('//section[.="Mouse Actions"]').click();
    await page.locator('//section[.="Click & Hold"]').click();
    await page.locator('//div[@id="circle"]').hover();
    await page.mouse.down();
    await page.waitForTimeout(3000);
    await page.mouse.up();
    await page.waitForTimeout(3000);

    //mouse hover actions 
    await page.locator('//section[.="Mouse Hover"]').click();
    await page.locator('//img[@class="w-5 h-5 mt-5 ml-3 cursor-pointer "]').hover();
    await page.waitForTimeout(3000);
    await page.mouse.move(100, 200);
    await page.waitForTimeout(3000);

})

test("scrolls the window y axis", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
    await page.waitForTimeout(3000);
    //y axis
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(3000);
    await page.mouse.wheel(0, -1000);
    await page.waitForTimeout(3000);
    //x axis
    await page.mouse.wheel(1500, 0);
    await page.waitForTimeout(3000);
    await page.mouse.wheel(-1500, 0);
})
test("scrolls the window x axis horizontal", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabHorizontal");
    await page.waitForTimeout(3000);
    await page.mouse.wheel(1500, 0);
    await page.waitForTimeout(3000);
    await page.mouse.wheel(-1500, 0);
    await page.waitForTimeout(3000);
})
test("scroll in to the element vertical in Y axis",async({page})=>{
    await  page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical');
    await page.locator('//input[@type="checkbox"]').scrollIntoViewIfNeeded();
    await page.locator('//input[@type="checkbox"]').click();
    await page.waitForTimeout(3000);
})

test.only("Drag and Drop",async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0');
    await page.locator('//div[text()="Drag Me"]').hover();
    await page.mouse.down();
    await page.mouse.move(100,200);
    await page.waitForTimeout(2000);
    await page.mouse.up();

})