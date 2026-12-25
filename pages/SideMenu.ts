import { expect, Locator, Page } from "@playwright/test";
import { MENU, MenuItem } from "../test-data/menu";

export class SideMenu {
    private readonly nav: Locator;
    readonly searchBox: Locator;

    constructor(private readonly page: Page) {
        this.nav = page.getByRole('navigation', { name: 'Sidepanel' });
        this.searchBox = page.getByPlaceholder('Search');

    }

    item(name: MenuItem): Locator{
        return this.nav.getByRole('link', {name, exact: true})
    }

    async navigateTo(name: MenuItem){
        await this.item(name).click();
        await expect(this.page).toHaveURL(MENU[name])
    }
    
}