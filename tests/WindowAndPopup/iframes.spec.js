import { expect, test } from "@playwright/test";
import { serialize } from "node:v8";
test.describe.configure({mode:serial})
test("handle the frame ", async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://ui.vision/demo/webtest/frames/");

    // ===========total frames will get, it will return form of array======

    let frames = await page.frames();
    console.log(frames.length);

    // if we want title off each frames use loop
    for (const frame of frames) {
        console.log(await frame.title());

    }
    console.log(await page.title());

    // Frame object 
    //frame()..... it will accept .....name ,url.....
    let frame_1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' });
    await frame_1.locator('//input[@name="mytext1"]').fill('nallathambi');
    await expect(await frame_1.locator('//input[@name="mytext1"]').inputValue()).toContain('nalla');
    await page.waitForTimeout(3000);
})
test("using frameLocator", async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://ui.vision/demo/webtest/frames/');
    await page.frameLocator('//frame[@src="frame_2.html"]').locator('//input[@name="mytext2"]').fill('nallathambi');

    // handle frames using method contentFrame()...............
    let frame = await page.locator('//frame[@src="frame_4.html"]').contentFrame();
    await frame.locator('//input[@name="mytext4"]').fill('nallathambi');
    await expect(await frame.locator('//input[@name="mytext4"]').inputValue()).toContain('nallatha')

    // iframe ===== nested frames
    let frame1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
    let button = await frame1.frameLocator('//frame').locator('//div[@class="nWQGrd zwllIb"]/descendant::div[@data-value="I am a human"]');
    await button.click();
    await page.waitForTimeout(3000);
})
test.only('demo qspider app ', async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/");
    await page.locator("//p[text()='UI Testing Concepts']").click();
    await page.locator("//section[text()='Frames']").click();

    await page.locator("//section[text()='iframes']").click();
    await page.frameLocator('//div[@id="root"]//iframe')
        .locator('#username').fill('nalla');
    const frame = await page.locator('//div[@id="root"]//iframe').contentFrame();
    await frame.locator('#password').fill('thambi');

    await frame.getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(5000)
    //div[@id="root"]
})
test('nested frme', async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/");
    await page.locator("//p[text()='UI Testing Concepts']").click();
    await page.locator("//section[text()='Frames']").click();

    await page.locator("//section[text()='iframes']").click();
    await page.getByRole('link', { name: 'Nested iframe' }).click();
    const parentframe = await page.frameLocator('iframe');
    const childframe = await parentframe.frameLocator('iframe');
    await childframe.locator('#email').fill('nallatham123@gmail.com');
    await childframe.locator('#password').fill('nalla123');
    await childframe.locator('#confirm-password').fill('nalla123');
    await childframe.getByRole('button', { name: 'Sign Up' }).click();
    await page.waitForTimeout(5000);


})