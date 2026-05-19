import { test } from "@playwright/test";

test("dragAnd drop use mouse ", async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0');
    await page.locator("//div[text()='Drag Me']").hover();
    await page.waitForTimeout(2000);
    await page.mouse.down();
    await page.mouse.move(100, 200);
    await page.waitForTimeout(2000);
    await page.mouse.up();

})
test("Drag and drop sourse and target using mouse ", async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
    await page.locator("//div[text()='Mobile Cover']").hover();
    await page.waitForTimeout(2000);
    await page.mouse.down();
    await page.waitForTimeout(2000);
    await page.locator("//div[text()='Mobile Accessories']/parent::div").hover();
    await page.waitForTimeout(2000);
    await page.mouse.up();
    await page.waitForTimeout(2000);

})

test("Drag and drop sourse and target using method boundingBox()", async ({ page }) => {

    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
    await page.locator("//div[text()='Mobile Cover']").hover();
    await page.waitForTimeout(2000);
    await page.mouse.down();
    await page.waitForTimeout(2000);
    let box = await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox();
    await page.mouse.move(box.x, box.y);
    await page.mouse.up();
    await page.waitForTimeout(2000);
    await page.waitForTimeout(3000);
})

test.only("Drag and drop sourse and target using method dragTo()", async ({ page }) => {

    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');
    let source = page.locator("//div[text()='Mobile Cover']");
    let target = page.locator("//div[text()='Mobile Accessories']/parent::div");
    await page.waitForTimeout(2000);
    await source.dragTo(target);
    await page.waitForTimeout(2000);

})