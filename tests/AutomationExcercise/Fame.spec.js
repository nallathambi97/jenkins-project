import { test } from "@playwright/test";

test("Example test", async ({ page }) => {

    await page.goto("https://demoapps.qspiders.com/ui/frames/nestedWithMultiple?sublist=3");

    // Outer frame
    let outerFrame = await page.frameLocator("//iframe");

    // Inner frame
    let  innerFrame = await outerFrame.frameLocator("//iframe");

    // Fill data
    await innerFrame.frameLocator("//iframe").first().locator("#email").fill("nalla");

    await innerFrame.frameLocator("//iframe").nth(1).locator("#password").fill("thambi");

     await innerFrame.frameLocator("//iframe").nth(2).locator("input[id='confirm']").fill("thambi");

    // Click submit
    await innerFrame.frameLocator("//iframe").nth(3).getByRole("button", { name: "Submit" }).click();

});
