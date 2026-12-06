import { test, expect } from '../fixtures/test.fixture';

// Login tests must start logged out: skip the fixture's saved session
test.use({ storageState: { cookies: [], origins: [] } });
test(`login successfully`, async ({ page, context, loginPage }) => {

    await loginPage.navigate();
    console.log(`Current URL: ${page.url()}`);

    await loginPage.login(
        process.env.HRM_USERNAME ?? 'Admin',
        process.env.HRM_PASSWORD ?? 'admin123',

    )
    await expect(page).toHaveURL(/dashboard/)
    const storageCookie = await context.cookies();
    console.log(`cookie after login`, storageCookie)
});


test(`login failed`, async ({ page, loginPage }) => {
    await loginPage.navigate();
    console.log(`Current URL: ${page.url()}`);

    await loginPage.login(
        'invalid_user',
        'invalid_pass',
    )
    await expect(page.getByText('Invalid credentials')).toBeVisible();
});


