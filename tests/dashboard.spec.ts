import { test, expect } from '../fixtures/test.fixture';

const EXPECTED_MENU = ['Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info',
    'Performance', 'Dashboard', 'Directory', 'Maintenance', 'Claim', 'Buzz']

test.beforeEach(async ({ page, dashboardPage }) => {
    await dashboardPage.navigate();
    await expect(page).toHaveURL(/dashboard/);
});

test.describe('Sidepanel UI', () => {
    test(`Sidepanel toggle collapse and expands on the menu`,{ tag: '@regression' }, async ({ page, dashboardPage }) => {

        //Initial state: expanded
        await expect(dashboardPage.toggleButton).toBeVisible();
        await expect(dashboardPage.toggleIcon).toHaveClass(/bi-chevron-left/);
        await expect(dashboardPage.menuItem('Dashboard')).toBeVisible();

        //Collapse
        await dashboardPage.clickToggle();
        await expect(dashboardPage.toggleIcon).toHaveClass(/bi-chevron-right/);
        await expect(dashboardPage.menuItem('Dashboard')).toBeHidden();

        // Expand again
        await dashboardPage.clickToggle()
        await expect(dashboardPage.toggleIcon).toHaveClass(/bi-chevron-lef/);
        await expect(dashboardPage.menuItem('Dashboard')).toBeVisible();




    })

    test(`Sidepanel has the correct menu items`, {tag: ['@smoke', '@critical']}, async ({ page, context, dashboardPage }) => {

        await expect(dashboardPage.menuItems).toHaveCount(EXPECTED_MENU.length);
        const count = await dashboardPage.menuItems.count();
        console.log(`Number menu items: `, count)
        await expect(dashboardPage.menuItems).toHaveText(EXPECTED_MENU);
        const storage = await context.cookies();
        console.log('coookie', storage )

    })

    test(`clicking a menu item makes it active`,{ tag: '@regression' }, async ({ page, context, dashboardPage }) => {
        await dashboardPage.menuItem('Admin').click();
        await expect(page).toHaveURL(/admin/);
        const storage = await context.cookies();
        console.log('coookie', storage )
        await expect(dashboardPage.activeMenuItem()).toHaveCount(1);
        await expect(dashboardPage.activeMenuItem()).toHaveText('Admin')
    })

    test(`each menu item has icon and text`,{tag: ['@smoke', '@regression']}, async ({ page, dashboardPage }) => {
        const items = dashboardPage.menuItems;
        const count = await items.count();

        for (let i = 0; i < count; i++) {
            const item = items.nth(i);
            expect(item.locator(dashboardPage.menuIcons)).toBeVisible();
            expect(item.locator(dashboardPage.menuTexts)).not.toBeEmpty();

        }
    })

    test(`search filters the menu`,{tag: ['@smoke', '@regression']}, async ({ page, dashboardPage }) => {
        await dashboardPage.searchMenuItem('adm');

        expect(dashboardPage.menuItems.count()).toBeGreaterThan(1)
        expect(dashboardPage.menuItems).toHaveText('Admin')
    })

    test(`search with no match shows no item`,{tag: ['@smoke', '@regression']}, async ({ page, dashboardPage }) => {
        await dashboardPage.searchMenuItem('abcdef');
        expect(dashboardPage.menuItems).toHaveCount(0)
        expect(dashboardPage.menuItems).not.toHaveText('abcdef')
    })

    test(`clearing the search shows all items again`,{tag: [ '@regression']}, async ({ page, dashboardPage }) => {
        await dashboardPage.searchMenuItem('adm');
        expect(dashboardPage.menuItems.count()).toBeGreaterThan(1)
        await dashboardPage.clearSearchBox();
        expect(dashboardPage.menuItems).toHaveCount(EXPECTED_MENU.length)
    })

})


test.describe('Responsive', () => {
    test.use({ viewport: { width: 375, height: 667 } });
    test(`sidepanel is hidden on mobile`, {tag: ['@smoke', '@regression']}, async ({ page, dashboardPage }) => {
        await expect(dashboardPage.panel).toBeHidden()
    })
})
