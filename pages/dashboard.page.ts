import { Page, Locator, expect } from '@playwright/test'

export class DashboardPage {
    readonly panel: Locator;
    readonly dashboardItem: Locator;
    readonly adminItem: Locator;
    readonly toggleButton: Locator;
    readonly toggleIcon: Locator;
    readonly menuItems: Locator;
    readonly menuIcons: Locator;
    readonly menuTexts: Locator;
    readonly searchTextbox: Locator;
  

    constructor(private readonly page: Page) {
        this.panel = page.getByRole('navigation',{name: 'Sidepanel'});
        this.dashboardItem = page.getByRole('link',{name: 'Dashboard'});
        this.adminItem = page.getByRole('link',{name: 'Admin'});
        this.toggleButton = this.panel.locator('button.oxd-main-menu-button')
        this.toggleIcon =  this.toggleButton.locator('i.oxd-icon');
        this.menuItems =  page.locator('.oxd-main-menu-item-wrapper');
        this.menuIcons =  page.locator('.oxd-main-menu-item--icon');
        this.menuTexts =  page.locator('.oxd-text--span oxd-main-menu-item--name');
        this.searchTextbox =  page.getByPlaceholder('Search');
    }

    async navigate(): Promise<void>{
        await this.page.goto('/web/index.php/dashboard/index');
    }

    menuItem(name: string):Locator{
        return this.panel.getByRole('link', {name, exact: true})
    }

    activeMenuItem():Locator{
        return this.panel.locator('a.oxd-main-menu-item.active');
    }

    async expectMenuItemActive(name:string): Promise<void>{
        await expect(this.menuItem(name)).toBeVisible();
        await expect(this.menuItem(name)).toHaveClass(/\bactive\b/);

    }


    async clickToggle(): Promise<void>{
        await this.toggleButton.click();
    }

    async clickOnMenuItem(name: string): Promise<void>{
        await this.menuItem(name).click();
    }
    async searchMenuItem(name: string): Promise<void>{
        await this.searchTextbox.fill(name);
    }

    async clearSearchBox(): Promise<void>{
        await this.searchTextbox.clear()
    }


}