import { test } from "@playwright/test";
import landinpage from "../PageObjectModel/Landing.page.js";
import loginpage from "../PageObjectModel/loginpage.page.js";
import login from "../testData/CRMdata.json";
import CreateTicketPage from "../PageObjectModel/CreateTicketpage.page.js";
import SignInPage from "../PageObjectModel/SignInPage.page.js";
import dashboardpage from "../PageObjectModel/dashboardpage.page.js";
import { generateEmail } from "../PageObjectModel/RandomNumber.js";
import { generaterandomNum } from "../PageObjectModel/RandomNumber.js";

test.use({ actionTimeout:20000});

test("end to end scenario", async ({ page }) => {

    let lop = new loginpage(page);
    let lp = new landinpage(page);
    let signpage = new SignInPage(page);
    let ctp = new CreateTicketPage(page);
    let lpage = new loginpage(page);
    let dp = new dashboardpage(page);

    let email = generateEmail();
    let random = generaterandomNum();



    page.on("dialog", async (dialog) => {
        console.log(await dialog.message());
        await dialog.accept();
    })

    await page.goto(login.url);
    await lp.signUplink.click();
    await signpage.sign(email);

    await page.waitForTimeout(3000);

    await lpage.loginAction(email);

    await dp.createTicketLink.click();
    await ctp.createTicketAction();
    await dp.viewTicketLink.click();
    await page.screenshot({ path: 'screenshot/js.png' });
    await page.waitForTimeout(3000);


})



