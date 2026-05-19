import { test, expect } from "@playwright/test";
test("end to end test", async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await page.getByPlaceholder("Search Amazon.in").fill('laptop');
    await page.locator("#nav-search-submit-button").click();

   const [newpage]=await Promise.all([
        page.waitForEvent('page'),
        page.locator('//h2[@class="a-size-medium a-spacing-none a-color-base a-text-normal"]').first().click()
    ]);
    newpage.waitForEvent('load');
   let a=await page.locator('//a[@class="a-link-normal s-line-clamp-2 puis-line-clamp-3-for-col-4-and-8 s-link-style a-text-normal"]').first().innerText();
console.log(a);



    // await page.locator('//input[@ type="submit"]').first().click();
    // await expect(page.locator('(//span[@class="a-size-base"])[1]')).toContainText('16GB RAM / 1TB SSD / Silver');
})
