import { Page, Locator, expect } from '@playwright/test'
import { EmployeeData } from "../test-data/employee.data";
import { randomEmployeeId } from "../test-data/utils";

const PLACEHOLDERS = {
    firstName: { placeholder: 'First Name' },
    lastName: { placeholder: 'Last Name' },
    middleName: { placeholder: 'Middle Name' },

} as const;

export type FieldKey = keyof typeof PLACEHOLDERS; // purpose?? why do we not declare it then can't use it
type ButtonName = 'Add' | 'Save' | 'Cancel';
type TextboxName = 'Employee Id'

export class AddEmployeePage {

    readonly employeeIdTextbox: Locator;
  
    constructor(private readonly page: Page) {
        this.employeeIdTextbox = this.inputGroup('Employee Id').getByRole('textbox');
    }

    // Match on the label only, so the group is still found while it shows an error message
    private inputGroup(label: TextboxName): Locator {
        return this.page.locator('.oxd-input-group', {
            has: this.page.locator('label').getByText(label, { exact: true }),
        });
    }

    button(name: ButtonName): Locator {
        return this.page.getByRole('button', { name, exact: true })
    }

    errorMessageByPlaceholder(placeholder: string): Locator {
        return this.page
            .locator('.oxd-input-group', { has: this.page.getByPlaceholder(placeholder, { exact: true }) })
            .filter({ hasNot: this.page.locator('.oxd-input-group') })
            .locator('.oxd-input-field-error-message')
    }

    errorMessageByTexbox(label: TextboxName): Locator {
        return this.inputGroup(label).locator('.oxd-input-field-error-message');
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

        await this.saveAndWaitForResult();

        // ID already taken: replace it with a new unique one and save again
        const employeeIdError = this.errorMessageByTexbox('Employee Id');
        if (await employeeIdError.filter({ hasText: 'Employee Id already exists' }).isVisible()) {
            await this.employeeIdTextbox.fill(randomEmployeeId());
            await expect(employeeIdError).toBeHidden();
            await this.saveAndWaitForResult();
        }
    }

    /** Clicks Save, then waits for either the details page or a validation error. */
    private async saveAndWaitForResult(): Promise<void> {
        await this.button('Save').click();
        await Promise.race([
            this.page.waitForURL(/\/pim\/viewPersonalDetails/),
            this.page.locator('.oxd-input-field-error-message').first().waitFor(),
        ]);
    }

    async clickButton(name: ButtonName): Promise<void> {
        await this.button(name).click();
    }

    
    async getEmployeeId(): Promise<string>{
        const id = this.employeeIdTextbox;
        await expect(id).not.toHaveValue('');
        return id.inputValue();
    }
    

}
