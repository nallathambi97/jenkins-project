import data from "../testData/CRMdata.json"
class loginpage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {

        this.emailTF = page.locator('#txtusername');
        this.emailpTF = page.locator('#txtpassword');
        this.loginBtn = page.getByRole('button', { name: 'Login' });

    }
    async loginAction(email) {

        
        await this.emailTF.fill(email)
        await this.emailpTF.fill("123");
        await this.loginBtn.click();
    }

}
export default loginpage