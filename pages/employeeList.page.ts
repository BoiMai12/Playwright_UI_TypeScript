import { Page, Locator } from '@playwright/test'



export class EmployeeListPage {
    readonly adddButton: Locator;
    readonly saveButton: Locator;
    
    readonly cancelButton: Locator;



    constructor(private readonly page: Page) {
        this.adddButton = page.getByRole('button', { name: /Add$/ });
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
        this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
        
    }
    async navigateEmployeeList() {
        await this.page.goto('web/index.php/pim/viewEmployeeList', { waitUntil: 'load' });
    }

    async navigateToAddEmployeePage(): Promise<void> {
        await this.adddButton.click();
    }


}