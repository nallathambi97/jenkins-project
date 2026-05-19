import { test, expect } from "@playwright/test";
test("Test Case_1", async ({ page }) => {

    let random = Math.floor((Math.random() * 100) + 1);
    let ran = Math.random();
    console.log(random);

    await page.goto('https://automationexercise.com/');
    let homepage = await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();
    console.log(homepage);

    await page.getByRole('link', { name: ' Signup / Login' }).click();
    //assertion
    await expect(page.locator("//h2[.='New User Signup!']")).toHaveText('New User Signup!');

    await page.getByPlaceholder('Name').fill("Nallathambi");
    await page.locator('//div[@class="signup-form"]/descendant::input[@name="email"]').fill(`nalla${random}@duoley.com`);


    await page.getByRole('button', { name: 'Signup' }).click();
    //assertion
    await expect(page.locator("//b[.='Enter Account Information']")).toBeVisible();
    //Enter account information
    await page.getByRole('radio', { name: 'Mr' }).first().click();
    await page.getByRole('textbox', { name: 'password' }).fill("nalla123");
    //handle drop down
    await page.locator('#days').selectOption('13');
    await page.locator('#months').selectOption('June');
    await page.locator('#years').selectOption('1998');

    await page.locator('#newsletter').check();
    await page.locator('#optin').click();

    //Address information
    await page.locator('#first_name').fill("nalla");
    await page.locator('#last_name').fill("Thambi");
    await page.locator('#company').fill("TestYantra");
    await page.locator('//input[@data-qa="address"]').fill('14,jeevanNagar,bangalore');
    await page.locator('#country').selectOption('India');

    await page.getByRole('textbox', { name: 'state' }).fill("karnataka");
    await page.locator('#city').fill("Bangalore");
    await page.locator('#zipcode').fill("560075");
    await page.locator('#mobile_number').fill("9517539875");
    //assertion
    await expect(page.locator("//button[.='Create Account']")).toBeVisible();

    await page.getByRole('button', { name: 'Create Account' }).click();
    await page.waitForTimeout(5000);

    //assertion 
    await expect(page.locator("//b[.='Account Created!']")).toBeVisible();

    await page.getByRole('link', { name: 'Continue' }).click();
    //assertion
    await page.waitForTimeout(5000);
    await expect(page.locator("//b[text()='Nallathambi']")).toBeVisible();
    await page.locator("//a[.=' Delete Account']").click();


})
test.only("Test Case_2", async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    const title = await page.title();
    //Assertion
    await expect(page).toHaveTitle('Automation Exercise');
    console.log('home page visible sucessfully');

    await page.getByRole('link', { name: ' Signup / Login' }).click({ force: true });
    //Assertion
    await expect(page.locator("//h2[.='Login to your account']")).toHaveText('Login to your account');
    console.log('login page visible successfully');


    await page.locator('//div[@class="login-form"]/descendant::input[@name="email"]').fill('nallatham@gmail.com');
    await page.getByPlaceholder('Password').fill('nalla123');
    await page.getByRole('button', { name: 'Login' }).click();
    //verify the username

    let username = await page.locator("//b[text()='nallatham']").innerText();
    await expect(page.locator("//b[text()='nallatham']")).toBeVisible(username);
    //logout  Account 

    await page.getByRole('link', { name: '  Logout' }).click();






})
test("test Case_3", async({page})=>{
await page.goto("https://automationexercise.com/");



})
// test.only('amazon',async({page})=>{
// await page.goto('https://www.amazon.in/');
// await page.waitForTimeout(5000);
// await page.getByRole('link',{name:'Sign in'}).click();
// await page.waitForTimeout(5000);
// await page.locator('#ap_email_login').fill('nallathambi');

// })