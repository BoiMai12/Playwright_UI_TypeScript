import { test, expect } from '../fixtures/test.fixture';

test(`add new Employee successfully`, async ({ page, context, dashboardPage, employeeListPage, addEmployeePage }) => {
    // Already logged in via the fixture's storageState
    const storage = await context.cookies();
    console.log('coookie', storage)
    await dashboardPage.navigate();
    await dashboardPage.navigateTo('PIM');
    await employeeListPage.navigateToAddEmployeePage();
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
    await addEmployeePage.addNewEmployee({
        firstName: 'John',
        middleName: 'M',
        lastName: 'Smith',
    });
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails/);
});

test(`add new Employee without fill data `, async ({ page,context, dashboardPage, employeeListPage, addEmployeePage }) => {
    // Already logged in via the fixture's storageState
    const storage = await context.cookies();
    console.log('coookie', storage)
    await dashboardPage.navigate();
    await dashboardPage.navigateTo('PIM');
    await employeeListPage.navigateToAddEmployeePage();
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
    await addEmployeePage.clickButton('Save');
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
    const firstNameError = addEmployeePage.errorMessage('First Name');
    const lastNameError = addEmployeePage.errorMessage('Last Name');
    // await expect(firstNameError).toBeVisible();
    await expect(firstNameError).toHaveText('Required');

    // await expect(lastNameError).toBeVisible();
    await expect(lastNameError).toHaveText('Required');


});




