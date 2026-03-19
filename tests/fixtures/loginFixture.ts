import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import * as dotenv from 'dotenv';

dotenv.config();


type LoginFixtures = {
    loggedInPage: Page;
};

export const loginTest = base.extend<LoginFixtures>({
    loggedInPage: async ({ page }, use) => {
        const baseUrl = process.env.BASE_URL || 'https://animated-gingersnap-8cf7f2.netlify.app/';
        const email = process.env.EMAIL || 'admin';
        const password = process.env.PASSWORD || 'password123';
        const loginPage = new LoginPage(page);
        await loginPage.goto(baseUrl);
        await loginPage.login(baseUrl, email, password);
        await use(page);
    },
});

export { expect };