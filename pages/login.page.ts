import {Page, Locator } from '@playwright/test'

export class LoginPage{
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(private readonly page:Page){
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name: 'Login', exact: true});
    }
     async navigate(){
        await this.page.goto('/web/index.php/auth/login', {waitUntil: 'load'});
    }
    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}