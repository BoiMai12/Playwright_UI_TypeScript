import { test, expect } from '../fixtures/test.fixture';
import { EmployeeDetailsPage } from '../pages/employeeDetails.page';
import { EmployeeListPage } from '../pages/employeeList.page';
import { buildEmployee, buildPersonalDetails, buildCustomFields } from '../test-data/employee.data';



test.describe('Add new Employee', { tag: ['@pim', '@regression'] }, async () => {
    // Employee Id of the employee created in the current test (undefined = nothing to clean up)
    let employeeId: string | undefined;
    test.beforeEach('Navigate to add employee page', async ({ page, context, dashboardPage, employeeListPage }) => {
        const storage = await context.cookies();
        console.log('coookie', storage)
        employeeId = undefined;
        await dashboardPage.navigate();
        await dashboardPage.navigateTo('PIM');
        await employeeListPage.navigateToAddEmployeePage();
        await expect(page).toHaveURL(/\/pim\/addEmployee/);
    });
    test.afterEach('Delete the created employee', async ({ dashboardPage, employeeListPage }) => {
        if (!employeeId) return;
        await dashboardPage.navigateTo('PIM');
        await employeeListPage.deleteEmployeeById(employeeId);

    })

    test(`add new Employee successfully`, { tag: '@smoke' }, async ({ page, addEmployeePage,  }) => {
        const employee = buildEmployee()
        await addEmployeePage.addNewEmployee(employee);
        await expect(page).toHaveURL(/\/pim\/viewPersonalDetails/);
        employeeId = await addEmployeePage.getEmployeeId()

        await expect(addEmployeePage.field('firstName')).toHaveValue(employee.firstName);
        await expect(addEmployeePage.field('middleName')).toHaveValue(employee.middleName);
        await expect(addEmployeePage.field('lastName')).toHaveValue(employee.lastName);
    });

    test(`add new Employee without fill data `,  { tag: ['@smoke', '@regression']},async ({ addEmployeePage }) => {

        const firstNameError = addEmployeePage.errorMessageByPlaceholder('First Name');
        const lastNameError = addEmployeePage.errorMessageByPlaceholder('Last Name');
        await addEmployeePage.clickButton('Save');
        // await expect(firstNameError).toBeVisible();
        await expect(firstNameError).toHaveText('Required');

        // await expect(lastNameError).toBeVisible();
        await expect(lastNameError).toHaveText('Required');


    });

});



test.describe('update all personal details', { tag: ['@pim', '@regression'] }, () => {
    let employeeId: string | undefined;
    test.beforeEach('Delete the setup employee - add employee',async ({ page, context, dashboardPage, employeeListPage, addEmployeePage, employeeDetailPage }) => {
        const storage = await context.cookies();
        console.log('coookie', storage)
        employeeId = undefined;
        await dashboardPage.navigate();
        await dashboardPage.navigateTo('PIM');
        await employeeListPage.navigateToAddEmployeePage();
        await expect(page).toHaveURL(/\/pim\/addEmployee/);
        const employee = buildEmployee()
        await addEmployeePage.addNewEmployee(employee);
        await expect(page).toHaveURL(/\/pim\/viewPersonalDetails/);
        employeeId = await employeeDetailPage.getEmployeeId();
    })

    test(`update Personal detail successfully`, { tag: ['@smoke', '@E2E','@regression']}, async ({ page, employeeDetailPage }) => {
        const detail = buildPersonalDetails();
        await employeeDetailPage.updatePersonalDetails(detail);
        await page.reload(); //reload to prove save function works
        await employeeDetailPage.expectPersonalDetails(detail)

    });
    test(`update Custom fields successfully`, { tag: ['@smoke','@E2E' '@regression']}, async ({ page, employeeDetailPage }) => {
        const detail = buildCustomFields();
        await employeeDetailPage.updateCustomFields(detail);
        await page.reload(); //reload to prove save function works
        await employeeDetailPage.expectCustomField(detail)

    });
      test(`update Attachment successfully`, async ({ page, employeeDetailPage }) => {
        await employeeDetailPage.uploadAttachment('fox.jpg');
        await page.reload(); //reload to prove save function works
        // await employeeDetailPage.expectup //need to write the step assertion

    });

        test.afterEach('Delete the setup employee - update employee', async ({ dashboardPage, employeeListPage }) => {
        if (!employeeId) return;
        await dashboardPage.navigate();
        await dashboardPage.navigateTo('PIM');
        await employeeListPage.deleteEmployeeById(employeeId);

    })

})




