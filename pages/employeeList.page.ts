import { Page, Locator, expect } from '@playwright/test'


type ButtonName = 'Add' | 'Save' | 'Cancel' | 'Search' | 'Yes, Delete' | 'No, Cancel';

export class EmployeeListPage {

    readonly employeeId: Locator;


    constructor(private readonly page: Page) {


        this.employeeId = page
            .locator('div.oxd-input-group')
            .filter({ has: page.locator('label', { hasText: 'Employee Id' }) })
            .locator('input');
    }

    button(name: ButtonName, exact = true): Locator {
        return this.page.getByRole('button', { name })
    }

    resultEmployeeId(id: string): Locator {
        return this.page.locator('.oxd-table-body').getByRole('row')
            .filter({ has: this.page.getByRole('cell', { name: id, exact: true }) })
    }

    trashEmployeeIcon(id: string): Locator {
        return this.page.locator('.oxd-table-body').getByRole('row')
            .filter({ has: this.page.getByRole('cell', { name: id, exact: true }) })
            .locator('i.bi-trash')
    }

    successToast(): Locator {
        return this.page.locator('.oxd-toast--success').getByText(/Successfully (Updated|Saved|Deleted)/)
    }


    async navigateEmployeeList() {
        await this.page.goto('web/index.php/pim/viewEmployeeList', { waitUntil: 'load' });
    }

    async navigateToAddEmployeePage() {
        await this.button('Add').click();
    }

    async searchEmployeeId(id: string): Promise<void> {
        await this.employeeId.fill(id);
        await this.button('Search').click();
    }


    async deleteEmployeeById(id: string): Promise<void> {
        console.log(`employee id: ${id}`);
        await this.searchEmployeeId(id);
        await expect(this.resultEmployeeId(id)).toHaveCount(1);
        await this.trashEmployeeIcon(id).click();
        await this.button('Yes, Delete').click();
        await expect(this.successToast()).toBeVisible();
        await expect(this.resultEmployeeId(id)).toHaveCount(0);

    }







}