
import  jsondata from "../testData/CRMdata.json"
class SignInPage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;

        this.nametextfeild = page.locator('#name');
        this.emailTextfeild = page.locator('#email');
        this.passwordTextfeild = page.locator('#password');
        this.repassword = page.locator('#cpassword');
        this.contactTextfeild = page.locator('#txtpassword');
        this.gendarBtn = page.locator('(//input[@type="radio"])[1]');
        this.submitbtn = page.locator('//input[@type="submit"]');
    }
    async sign( email) {
        await this.nametextfeild.fill("nalla");
        await this.emailTextfeild.fill(email);
        await this.passwordTextfeild.fill("123");
        await this.repassword.fill('123');
        await this.contactTextfeild.fill('8524568525');
        await this.gendarBtn.click();
        await this.submitbtn.click();
        await this.page.waitForTimeout(5000);

    }
}
export default SignInPage;
