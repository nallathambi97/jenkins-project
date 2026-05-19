class CreateTicketPage {

  /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.subTextFeild = page.locator("#subject");
        this.taskType = page.locator('//select[@name="tasktype"]');
        this.priorty = page.locator('//select[@name="priority"]');

        this.descriptionBox = page.locator('//textarea[@name="description"]')
        this.sendBtn=page.locator('//input[@name="send"]');
    }
    async createTicketAction(){
        await this.subTextFeild.fill('create new ticket');
        await this.taskType.selectOption({label:'Billing'});
        await this.priorty.selectOption({label:'Important'});
        await this.descriptionBox.fill('i am creating new ticket about requirment');
        await this.sendBtn.click();

    }

}
export default CreateTicketPage;