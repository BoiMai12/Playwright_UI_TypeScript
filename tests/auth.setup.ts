import { test as setup, expect } from '../fixtures/test.fixture';
import type { Browser } from '@playwright/test';
import fs from 'fs';
import { STORAGE_STATE } from '../playwright.config';
import { credentials } from '../configs/credentials';

// Set AUTH_DEBUG=1 to print each decision
const log = (msg: string) => {
    if (process.env.AUTH_DEBUG) console.log(`[auth] ${msg}`);
};

/** Reads user.json. Returns undefined if it is missing, empty, broken or has no cookies. */
function readSavedSession() {
    try {
        const state = JSON.parse(fs.readFileSync(STORAGE_STATE, 'utf-8'));
        return state.cookies?.length ? state : undefined;
    } catch {
        return undefined;
    }
}

/**
 * Asks the server if the session is alive: an expired one is redirected to the login page.
 * The file alone cannot tell us, because the cookie has no expiry date (expires: -1).
 */
async function isSessionAlive(browser: Browser, baseURL?: string): Promise<boolean> {
    const page = await browser.newPage({ storageState: STORAGE_STATE, baseURL });
    await page.goto('/web/index.php/dashboard/index');
    const alive = /\/dashboard/.test(page.url());
    await page.close();
    return alive;
}

// Runs once before all tests. Every test then starts with the session in user.json
setup('authenticate', async ({ page, browser, baseURL, loginPage }) => {
    if (!readSavedSession()) {
        log('No data in user.json -> login');
    } else if (await isSessionAlive(browser, baseURL)) {
        log('Session alive -> reuse it, no login');
        return;
    } else {
        log('Session expired -> login again');
    }

    await loginPage.navigate();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/dashboard/);

    await page.context().storageState({ path: STORAGE_STATE });
    log('New session saved to user.json');
});
