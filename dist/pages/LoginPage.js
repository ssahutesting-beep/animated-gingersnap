var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { expect } from '@playwright/test';
import { DASHBOARD_H1 } from '../constants.js';
export class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'password' });
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
    }
    goto(baseUrl) {
        return __awaiter(this, void 0, void 0, function* () {
            const url = baseUrl || this.page.url() || '/';
            yield this.page.goto(url);
        });
    }
    login(baseUrl, email, password) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.emailInput.fill(email);
            yield this.passwordInput.fill(password);
            yield this.signInButton.click();
            yield expect(this.page).toHaveURL(baseUrl);
            const webAppHeader = this.page.locator('header h1');
            yield expect(webAppHeader).toHaveText(DASHBOARD_H1);
        });
    }
}
