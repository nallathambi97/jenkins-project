import { test } from "@playwright/test"


test.only("tabs", async ({ browser }) => {

    const context = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin'
        }
    });

    const page = await context.newPage();

    await page.goto('https://the-internet.herokuapp.com/basic_auth');

    await page.waitForTimeout(5000);
}) ;


test("ecommerce application ", async ({ browser }) => {
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://www.asos.com/')
    await page.locator('//span[@type="accountEasterUnfilled"]').click();
    await page.locator('//span[text()="Sign In"]').click();
    //await page.getByRole('button',{name:'Sign In'}).click();
    //username 
    await page.locator('#email').fill('nallathambiaero@gmail.com');
    //await page.getByRole('span',{name:'Continue'}).click();
    await page.locator('//button[@type="submit"]').click();

    //password
    await page.locator('#password').fill('Keerthi@1306')
    //await page.getByRole('button',{name:'Sign in'}).click();
    //button[@data-elid="header-account-button"]
    await page.waitForTimeout(3000);
})
test("H&M", async ({ browser }) => {

    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://www2.hm.com/en_in/index.html/');
    await page.locator('//button[@data-elid="header-account-button"]').click();
    await page.locator('#email').fill('nallathambiaero@gmail.com');
    await page.locator('//button[text()="Continue"]').click();
    await page.locator('#password').fill('Keerthi@1306')
    await page.locator('//button[text()="Continue"]').click();

    await page.waitForTimeout(5000);
})//button[@data-elid="header-account-button"]