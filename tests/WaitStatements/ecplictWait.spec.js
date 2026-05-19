import { test } from "@playwright/test";
test("explict wait ", async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    //  await page.goto("//button[@type='text']").click();


    await page.waitForSelector("//input[@id='twotabsearchtextbox']", { state: 'visible' });
    await page.locator("//input[@id='twotabsearchtextbox']").fill("shoes");


    //  await page.locator('//div[@class="s-suggestion-container"]', { hasText: " for woman" }).waitFor({ timeout: 5000 });
    await page.locator('//div[@class="s-suggestion-container"]', { hasText: " for woman" }).waitFor({ state: 'visible', timeout: 5000 });
    let autosug = await page.locator('//div[@class="s-suggestion-container"]').allTextContents();
    console.log(autosug);

})

test("waitFornavigation", async ({ page }) => {
    await page.goto("https://www.amazon.in/");

    await Promise.all([
        page.waitForNavigation(),
        page.locator("#nav-cart-text-container").click()

    ])

    //    // await page.waitForNavigation();
    //     await page.click("#nav-cart-text-container");
    //    // await page.locator("#nav-cart-text-container").click();
})
test.only("waitForLoadState", async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await page.waitForLoadState('load',{timeout:3000});
}
)