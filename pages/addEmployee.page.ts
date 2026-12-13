import { Page, Locator, expect } from '@playwright/test'
import { randomEmployeeId } from "./timeRandom";

const PLACEHOLDERS = {
    firstName: { placeholder: 'First Name' },
    lastName: { placeholder: 'Last Name' },
    middleName: { placeholder: 'Middle Name' },

} as const;

export type FieldKey = keyof typeof PLACEHOLDERS; // purpose?? why do we not declare it then can't use it

export type EmployeeData = {
    firstName: string;
    lastName: string;
    middleName?: string;
    employeeId?: string;
};

export class AddEmployeePage {
    readonly adddButton: Locator;
    readonly saveButton: Locator;

    readonly cancelButton: Locator;
    readonly employeeIdTextbox: Locator;


    constructor(private readonly page: Page) {
        this.adddButton = page.getByRole('button', { name: 'Add', exact: true });
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
        this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
        this.employeeIdTextbox = page.locator('.oxd-input-group', { hasText: /^Employee Id$/ }).getByRole('textbox');

    }
    async navigateAddEmployee() {
        await this.page.goto('/web/index.php/pim/addEmployee', { waitUntil: 'load' });
    }


    field(key: FieldKey): Locator {
        return this.page.getByPlaceholder(PLACEHOLDERS[key].placeholder);
    }

    async addNewEmployee(data: EmployeeData): Promise<void> {
        await this.field('firstName').fill(data.firstName);
        await this.field('lastName').fill(data.lastName);

        if (data.middleName) {
            await this.field('middleName').fill(data.middleName);
        }

        if (data.employeeId) {
            await this.employeeIdTextbox.fill(data.employeeId);
        } else if ((await this.employeeIdTextbox.inputValue()).trim() === '') {
            // Keep the ID the app pre-filled; only generate one if it is empty
            await this.employeeIdTextbox.fill(randomEmployeeId());
        }

        await this.saveButton.click();
    }



}
