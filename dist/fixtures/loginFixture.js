var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import * as dotenv from 'dotenv';
dotenv.config();
export const loginTest = base.extend({
    loggedInPage: (_a, use_1) => __awaiter(void 0, [_a, use_1], void 0, function* ({ page }, use) {
        const baseUrl = process.env.BASE_URL || 'https://animated-gingersnap-8cf7f2.netlify.app/';
        const email = process.env.EMAIL || 'admin';
        const password = process.env.PASSWORD || 'password123';
        const loginPage = new LoginPage(page);
        yield loginPage.goto(baseUrl);
        yield loginPage.login(baseUrl, email, password);
        yield use(page);
    }),
});
export { expect };
