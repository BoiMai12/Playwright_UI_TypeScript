import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";
import { EmployeeListPage } from "../pages/employeeList.page";
import { AddEmployeePage } from "../pages/addEmployee.page";
import { SideMenu } from "../pages/SideMenu";


type MyFixtures = {
    loginPage: LoginPage;
    menu: SideMenu;
    dashboardPage: DashboardPage;
    employeeListPage: EmployeeListPage;
    addEmployeePage: AddEmployeePage;
}
export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage)
    },
    menu: async ({page}, use) =>{
        await use(new SideMenu(page));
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

})

export { expect }