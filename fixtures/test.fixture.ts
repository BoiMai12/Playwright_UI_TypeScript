import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";
import { EmployeeListPage } from "../pages/employeeList.page";
import { AddEmployeePage } from "../pages/addEmployee.page";
import { SideMenu } from "../pages/SideMenu";
import { EmployeeDetailsPage } from "../pages/employeeDetails.page";


type MyFixtures = {
    loginPage: LoginPage;

    dashboardPage: DashboardPage;
    employeeListPage: EmployeeListPage;
    addEmployeePage: AddEmployeePage;
    employeeDetailPage: EmployeeDetailsPage; 
}
export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage)
    },

    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage)

    },
    employeeListPage: async ({ page }, use) => {
        const employeeListPage = new EmployeeListPage(page);
        await use(employeeListPage)

    },

    addEmployeePage: async ({ page }, use) => {
        const addEmployeePage = new AddEmployeePage(page);
        await use(addEmployeePage)

    },

     employeeDetailPage: async ({ page }, use) => {
        const employeeDetailPage = new EmployeeDetailsPage(page);
        await use(employeeDetailPage)

    },

})

export { expect }