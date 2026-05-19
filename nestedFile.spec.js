import { test, expect } from '@playwright/test';

test.only('test', async ({ page }) => {
  await page.goto('https://demoapps.qspiders.com/ui/frames/nestedWithMultiple?sublist=3');
 // await page.locator('iframe').contentFrame().locator('iframe').contentFrame().locator('iframe').first().contentFrame().getByRole('textbox', { name: 'Email:' }).click();
  await page.locator('iframe').contentFrame().locator('iframe').contentFrame().locator('iframe').nth(1).contentFrame().getByRole('textbox', { name: 'Password:' }).click();
  await page.locator('iframe').contentFrame().locator('iframe').contentFrame().locator('iframe').nth(1).contentFrame().getByRole('textbox', { name: 'Password:' }).click();
  await page.locator('iframe').contentFrame().locator('iframe').contentFrame().locator('iframe').nth(2).contentFrame().getByRole('textbox', { name: 'Confirm Password:' }).click();
  await page.locator('iframe').contentFrame().locator('iframe').contentFrame().locator('iframe').nth(3).contentFrame().getByRole('button', { name: 'Submit' }).click();
});

test("test2", async ({ page }) => {
  await page.goto('https://demoapps.qspiders.com/ui/frames/nestedWithMultiple?sublist=3');
 // All frame locators
    const frames = ['#frame1','#frame2', '#frame3','#frame4', '#frame5', '#frame6'];
    let currentFrame = page;
for (const frameSelector of frames) {
  currentFrame = await currentFrame.frameLocator(frameSelector);  
}
 await currentFrame.locator("#email").fill("nalla");
 await currentFrame.locator("#password").fill("nalla123");
 


});