import { test, expect } from '../fixtures/test.fixture';

test(`add new add Employee successfully`, async ({ page, dashboardPage, menu, employeeListPage, addEmployeePage }) => {
    // Already logged in via the fixture's storageState
    await dashboardPage.navigate();
    await menu.navigateTo('PIM');
    await employeeListPage.navigateToAddEmployeePage();
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
    await addEmployeePage.addNewEmployee({
        firstName: 'John',
        middleName: 'M',
        lastName: 'Smith',
    });
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails/);
});



