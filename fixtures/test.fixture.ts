import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";
import { credentials } from "../configs/credentials";
import fs from "fs";
import path from "path";


type MyFixtures = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
}
type WorkerFixtures = {
    workerStorageState: string;
}
export const test = base.extend<MyFixtures, WorkerFixtures>({

    storageState: ({ workerStorageState }, use) => use(workerStorageState),
    
    workerStorageState: [async ({ browser }, use, workerInfo) => {
        const id = workerInfo.parallelIndex;
        const file = path.resolve('playwright/.auth', `worker-${id}.json`);
        const baseURL = workerInfo.project.use.baseURL;
        // Set AUTH_DEBUG=1 to print each step of the session flow
        const log = (msg: string) => {
            if (process.env.AUTH_DEBUG) console.log(`[auth][worker ${id}] ${msg}`);
        };

        log(`1. Worker started → session file: ${file}`);

        // Reuse the saved session from an earlier run, but only if it is still valid
        if (fs.existsSync(file)) {
            log('2. Session file found → checking if it is still valid');
            const check = await browser.newPage({ storageState: file, baseURL });
            await check.goto('/web/index.php/dashboard/index');
            log(`3. Opened dashboard with saved cookies → landed on ${check.url()}`);
            const stillLoggedIn = /dashboard/.test(check.url());
            await check.close();
            if (stillLoggedIn) {
                log('4. Session VALID → reusing it, no login needed');
                await use(file);
                return;
            }
            log('4. Session EXPIRED (redirected to login) → deleting file');
            fs.unlinkSync(file); // session expired → log in again below
        } else {
            log('2. No session file → must log in');
        }

        log('5. Opening a clean browser page (no cookies)');
        const page = await browser.newPage({
            storageState: undefined,
            baseURL
        });
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        log(`6. On login page: ${page.url()}`);
        await loginPage.login(credentials.username, credentials.password);
        log(`7. Submitted credentials for user "${credentials.username}"`);
        await expect(page).toHaveURL(/dashboard/)
        log(`8. Login OK → now on ${page.url()}`);

        await page.context().storageState({ path: file })
        const saved = JSON.parse(fs.readFileSync(file, 'utf-8'));
        log(`9. Saved session → ${saved.cookies.length} cookie(s): ${saved.cookies.map((c: { name: string }) => c.name).join(', ')}`);
        await page.close();
        log('10. Login page closed → every test in this worker now starts with this session');
        await use(file);
    }, { scope: 'worker' }],
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage)
    },

    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage)

    },

})

export { expect }