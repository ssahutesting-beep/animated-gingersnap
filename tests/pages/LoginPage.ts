import { expect, Page } from '@playwright/test';
import { DASHBOARD_H1 } from '../constants.js';

export class LoginPage {
    readonly page: Page;
    readonly emailInput;
    readonly passwordInput;
    readonly signInButton;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'password' });
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
    }

    async goto(baseUrl: string) {
       const url = baseUrl || this.page.url() || '/';
       await this.page.goto(url);
    }

    async login(baseUrl: string, email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();

        await expect(this.page).toHaveURL(baseUrl);
        const webAppHeader = this.page.locator('header h1');
        await expect(webAppHeader).toHaveText(DASHBOARD_H1);
    }
}