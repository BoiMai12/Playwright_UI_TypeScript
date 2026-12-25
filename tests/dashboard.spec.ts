import { test, expect } from '../fixtures/test.fixture';

const EXPECTED_MENU = ['Admin', 'PIM', 'Leave', 'Time', 'Recruitment', 'My Info',
    'Performance', 'Dashboard', 'Directory', 'Maintenance', 'Claim', 'Buzz']



// Already logged in via the fixture's storageState — just open the dashboard
test.beforeEach(async ({ page, dashboardPage }) => {
    await dashboardPage.navigate();
    await expect(page).toHaveURL(/dashboard/);
});

test.describe('Sidepanel UI', { tag: ['@dashboard', '@regression'] }, () => {
    test(`Sidepanel toggle collapse and expands on the menu`, async ({ page, dashboardPage }) => {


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

    test(`Sidepanel has the correct menu items`, { tag: '@smoke' }, async ({ page, dashboardPage }) => {

        await expect(dashboardPage.menuItems).toHaveCount(EXPECTED_MENU.length);
        const count = await dashboardPage.menuItems.count();
        console.log(`Number menu items: `, count)
        await expect(dashboardPage.menuItems).toHaveText(EXPECTED_MENU);

    })

    test(`clicking a menu item makes it active`, async ({ page, dashboardPage }) => {
        await dashboardPage.menuItem('Admin').click();
        await expect(page).toHaveURL(/admin/);
        await expect(dashboardPage.activeMenuItem()).toHaveCount(1);
        await expect(dashboardPage.activeMenuItem()).toHaveText('Admin')
    })

    test(`each menu item has icon and text`, async ({ page, dashboardPage }) => {
        const items = dashboardPage.menuItems;
        const count = await items.count();

        for (let i = 0; i < count; i++) {
            const item = items.nth(i);
            await expect(item.locator(dashboardPage.menuIcons)).toBeVisible();
            await expect(item.locator(dashboardPage.menuTexts)).not.toBeEmpty();

        }
    })

    test(`search filters the menu`, async ({ page, context, dashboardPage }) => {
        const storage = await context.cookies();
        console.log('coookie', storage )
        await dashboardPage.searchMenuItem('adm');

        await expect(dashboardPage.menuItems).toHaveCount(1)
        await expect(dashboardPage.menuItems).toHaveText(['Admin'])
    })

    test(`search with no match shows no item`, async ({ page,context,  dashboardPage }) => {
           const storage = await context.cookies();
        console.log('coookie', storage )
        
        await dashboardPage.searchMenuItem('abcdef');
        await expect(dashboardPage.menuItems).toHaveCount(0)
    })

    test(`clearing the search shows all items again`, async ({ page, dashboardPage }) => {
        await dashboardPage.searchMenuItem('adm');
        await expect(dashboardPage.menuItems).toHaveCount(1)
        await dashboardPage.clearSearchBox();
        await expect(dashboardPage.menuItems).toHaveCount(EXPECTED_MENU.length)
    })

})


test.describe('Responsive', { tag: ['@dashboard', '@regression', '@mobile'] }, () => {
    test.use({ viewport: { width: 375, height: 667 } });
    test(`sidepanel is hidden on mobile`, async ({ page, dashboardPage }) => {
        await expect(dashboardPage.panel).toBeHidden()
    })
})
