import { Page, Locator, expect } from '@playwright/test'
import { randomEmployeeId } from "./timeRandom";

const PLACEHOLDERS = {
    firstName: { placeholder: 'First Name' },
    lastName: { placeholder: 'Last Name' },
    middleName: { placeholder: 'Middle Name' },

} as const;

type FieldLabel = 'Employee Id' | "Driver's License Number" | 'Other Id' | 'License Expiry Date';
type DropdownLabel = 'Nationality' | 'Marital Status';
export type FieldKey = keyof typeof PLACEHOLDERS; // purpose?? why do we not declare it then can't use it

export class EmployeeDetailsPage {

    constructor(private readonly page: Page) {
    }

    textbox(label: FieldLabel): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({ has: this.page.getByLabel(label, { exact: true }) })
            .filter({ hasNot: this.page.locator('.oxd-input-group') })
            .getByRole('textbox')
    }



    async navigateAddEmployee() {
        await this.page.goto('/web/index.php/pim/addEmployee', { waitUntil: 'load' });
    }


    field(key: FieldKey): Locator {
        return this.page.getByPlaceholder(PLACEHOLDERS[key].placeholder);
    }

    dropdown(label: DropdownLabel): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({ has: this.page.getByText(label, { exact: true }) })
            .filter({ hasNot: this.page.locator('.oxd-input-group') })
            .locator('.oxd-select-text')
    }

    dropdownOption(item: string): Locator{
        return this.page.getByRole('option', {name: item, exact: true})
    }

    async selectedDropdown(label: DropdownLabel, item: string): Promise<void>{
        await this.dropdown(label).click();
        await this.dropdownOption(item).click();
        await expect(this.dropdown(label)).toHaveText(item);

    }

}
