import { Page, Locator, expect } from '@playwright/test'
import { randomEmployeeId } from "./timeRandom";
import { CustomFields, Gender, PersonalDetails } from '../test-data/employee.data';
import { testFile } from '../test-data/utils';

const PLACEHOLDERS = {
    firstName: { placeholder: 'First Name' },
    lastName: { placeholder: 'Last Name' },
    middleName: { placeholder: 'Middle Name' },

} as const;

type FieldLabel = 'Employee Id' | "Driver's License Number" | 'Other Id' | 'License Expiry Date' | 'Date of Birth' | 'Test_Field';
type DropdownLabel = 'Nationality' | 'Marital Status' | 'Blood Type';

export type FieldPlaceHolder = keyof typeof PLACEHOLDERS; // purpose?? why do we not declare it then can't use it

export class EmployeeDetailsPage {
    readonly personalForm: Locator;
    readonly customForm: Locator;
    readonly browseAttachment: Locator;
    readonly attachmentForm: Locator;
    readonly addButton: Locator;
    readonly attachmentFileName: Locator;
    


    constructor(private readonly page: Page) {
        this.personalForm = page.locator('form')
            .filter({ has: page.getByText('Employee Full Name', { exact: true }) });
        this.customForm = page.locator('form')
            .filter({ has: page.getByText('Blood Type', { exact: true }) });

        this.attachmentForm = page.locator('.orangehrm-attachment');
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.browseAttachment = page.getByText('Browse');
        this.attachmentFileName = page.locator('.div.oxd-file-div')
            .filter({ has: this.browseAttachment })
            .locator('.oxd-file-input-div');
         

    }

    textbox(label: FieldLabel): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({ has: this.page.getByLabel(label, { exact: true }) })
            .filter({ hasNot: this.page.locator('.oxd-input-group') })
            .getByRole('textbox')
    }

    attachmentOnList(imageName: string): Locator{
        return this.page.getByRole('cell', { name: imageName, exact: true });
    }


    async navigateAddEmployee() {
        await this.page.goto('/web/index.php/pim/addEmployee', { waitUntil: 'load' });
    }


    field(key: FieldPlaceHolder): Locator {
        return this.page.getByPlaceholder(PLACEHOLDERS[key].placeholder);
    }

    dropdown(label: DropdownLabel): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({ has: this.page.getByText(label, { exact: true }) })
            .filter({ hasNot: this.page.locator('.oxd-input-group') })
            .locator('.oxd-select-text')
    }

    dropdownOption(item: string): Locator {
        return this.page.getByRole('option', { name: item, exact: true })
    }

    genderRadio(gender: Gender): Locator {
        return this.page.getByRole('radio', { name: gender, exact: true });
    }

    async selectedDropdown(label: DropdownLabel, item: string): Promise<void> {
        await this.dropdown(label).click();
        await this.dropdownOption(item).click();
        await expect(this.dropdown(label)).toHaveText(item);

    }

    async fillDate(label: FieldLabel, value: string): Promise<void> {
        await this.textbox(label).fill(value);
        await this.page.getByRole('heading', { name: 'Personal Details', exact: true }).click();

    }

    successToast(): Locator {
        return this.page.locator('.oxd-toast--success').getByText(/Successfully (Updated|Saved)/)
    }

    saveButton(form: Locator): Locator {
        return form.getByRole('button', { name: 'Save', exact: true })
    }

    async selectGender(gender: Gender): Promise<void> {
        await this.genderRadio(gender).click();
        await expect(this.genderRadio(gender)).toBeChecked();
    }

    async getEmployeeId(): Promise<string> {
        const id = this.textbox('Employee Id');
        await expect(id).not.toHaveValue('');
        return id.inputValue();
    }


    // ------Update Data-------

    async updatePersonalDetails(d: PersonalDetails): Promise<void> {
        await this.field('firstName').fill(d.firstName);
        await this.field('middleName').fill(d.middleName);
        await this.field('lastName').fill(d.lastName);
        await this.textbox('Other Id').fill(d.otherId);
        await this.textbox("Driver's License Number").fill(d.licenseNumber);
        await this.fillDate('License Expiry Date', d.licenseExpiry)
        await this.selectedDropdown('Nationality', d.nationality);
        await this.selectedDropdown('Marital Status', d.maritalStatus);
        await this.fillDate('Date of Birth', d.dateOfBirth);
        await this.selectGender(d.gender);
        await this.saveButton(this.personalForm).click();
        await expect(this.successToast()).toBeVisible();

    }

    async updateCustomFields(d: CustomFields): Promise<void> {
        await this.selectedDropdown('Blood Type', d.bloodType);
        await this.textbox('Test_Field').fill(d.testField);
        await this.saveButton(this.customForm).click();
        await expect(this.successToast()).toBeVisible();
    }

    async uploadAttachment(imageName: string): Promise<void> {
        await this.addButton.click();
        await this.browseAttachment.setInputFiles(testFile(imageName));
        await expect(this.attachmentFileName.getByText(imageName)).toBeVisible();
        await this.saveButton(this.attachmentForm).click();
        await expect(this.successToast()).toBeVisible();
        await expect(this.page.getByText(imageName)).toBeVisible();


    }


    // ---- Assertion--------
    async expectPersonalDetails(d: PersonalDetails): Promise<void> {
        await expect(this.field('firstName')).toHaveValue(d.firstName);
        await expect(this.field('middleName')).toHaveValue(d.middleName);
        await expect(this.field('lastName')).toHaveValue(d.lastName);
        await expect(this.textbox('Other Id')).toHaveValue(d.otherId);
        await expect(this.textbox('Other Id')).toHaveValue(d.otherId);
        await expect(this.textbox("Driver's License Number")).toHaveValue(d.licenseNumber);
        await expect(this.textbox('License Expiry Date')).toHaveValue(d.licenseExpiry);
        await expect(this.dropdown('Nationality')).toHaveText(d.nationality);
        await expect(this.dropdown('Marital Status')).toHaveText(d.maritalStatus);
        await expect(this.textbox('Date of Birth')).toHaveValue(d.dateOfBirth);
    }


    async expectCustomField(d: CustomFields): Promise<void> {
        await expect(this.textbox('Test_Field')).toHaveValue(d.testField);
        await expect(this.dropdown('Nationality')).toHaveText(d.bloodType);

    }





}
