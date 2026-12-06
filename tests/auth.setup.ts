import { test as setup, expect } from '../fixtures/test.fixture';

import { STORAGE_STATE } from "../playwright.config";
import fs from 'fs'
import { from } from "node:stream/iter";

const SESSION_COOKIE = 'session_id';
const BUFFER_SEC = 5 * 60;

function isSessionStillValid(): boolean {
    if (!fs.existsSync(STORAGE_STATE)) return false;
    const state = JSON.parse(fs.readFileSync(STORAGE_STATE, 'utf-8'));
    const cookie = state.cookies?.find((c: any) => c.name === SESSION_COOKIE);
    if (!cookie) return false;
    if (cookie.expires === -1) return true;
    return cookie.expires > Date.now() / 1000 + BUFFER_SEC;

}


setup('authenticate', async ({ page, loginPage }) => {
    setup.skip(isSessionStillValid(), 'Reusing saved session');
    await loginPage.navigate();
    await loginPage.login(process.env.HRM_USERNAME ?? 'Admin',
        process.env.HRM_PASSWORD ?? 'admin123',)

    await expect(page).toHaveURL(/dashboard/);
    await page.context().storageState({path: STORAGE_STATE});


})