import { test } from "@playwright/test";
import { count } from "node:console";
test("single select dropdown", async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0');
    //using value can handle dropdown
    await page.locator('#select3').click();
    await page.locator('#select3').selectOption({ value: 'India' })
    //using visible text can handle dropdown
    await page.locator('#select5').click();
    await page.locator('#select5').selectOption({ label: 'Karnataka' });
    //using index can handle dropdown
    await page.locator("//label[text()='City']/following-sibling::select").click();
    await page.locator("//label[text()='City']/following-sibling::select").selectOption({ index: 5 });
    await page.waitForTimeout(3000);
})
test("multi dropdown", async ({ page }) => {
    await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0');
    await page.getByRole('link', { name: 'Multi Select' }).click();
    // await page.locator('#select-multiple-native').selectOption([{ value: 'Mens Casual Slim Fit' }, { value: 'White Gold Plated Princess' }, { value: 'Pierced Owl Rose Gold Plated Stainless Steel Double' }]);
    await page.locator('#select-multiple-native').selectOption([{ index: 1 }, { index: 2 }, { index: 3 }, { index: 4 }])
    await page.getByRole('button', { name: 'Add' }).click();
    await page.waitForTimeout(3000);
})
test.only('Custom dropdown', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.locator('#twotabsearchtextbox').first().fill('shoes');
    await page.locator('#nav-search-submit-button').click();

    //await page.getByRole('heading',{name: "XA Pro 3D GTX Trail Running Shoes, Men's"}).click();

    await page.waitForTimeout(3000);

    // await page.locator('#a-autoid-0-announce').click();

    await page.locator('//span[@class="a-button-text a-declarative"]/parent::span/descendant::i[@class="a-icon a-icon-dropdown"]').click({ force: true });

    await page.waitForTimeout(3000);
    await page.locator('//li[@class="a-dropdown-item a-declarative"]').first().waitFor({ state: "visible" });
    let texts = await page.locator('//li[@class="a-dropdown-item a-declarative"]').allTextContents();
    console.log(texts);
    let count = 0;
    for (const text of texts) {
        if (text === 'Best Sellers') {
            count++;
            console.log(text);
            console.log(count);

            break;
        }
    }

    // await page.goto("https://www.flipkart.com")
    // await page.waitForTimeout(3000)
})