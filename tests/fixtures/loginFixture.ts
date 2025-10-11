import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import * as dotenv from 'dotenv';

dotenv.config();

const baseUrl = process.env.BASE_URL!;
const email = process.env.EMAIL!;
const password = process.env.PASSWORD!;

type LoginFixtures = {
    loggedInPage: Page;
};

export const loginTest = base.extend<LoginFixtures>({
    loggedInPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto(baseUrl);
        await loginPage.login(baseUrl, email, password);
        await use(page);
    },
});

export { expect };