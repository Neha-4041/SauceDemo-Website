import { Page } from "@playwright/test";

export class Loginpage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // locators
    private usernameTextbox = '#user-name';
    private passwordTextbox = '#password';
    private loginButton = '#login-button';

    // actions
    public async enterUsernameTextbox(username: string) {
        await this.page.locator(this.usernameTextbox).fill(username);
    }

    public async enterPasswordTextbox(password: string) {
        await this.page.locator(this.passwordTextbox).fill(password);
    }

    public async clickOnLoginButton() {
        await this.page.locator(this.loginButton).click();
    }
}