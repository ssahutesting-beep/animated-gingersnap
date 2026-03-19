var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { loginTest } from './loginFixture.js';
export const test = loginTest.extend({
    getColumnLocator: (_a, use_1) => __awaiter(void 0, [_a, use_1], void 0, function* ({ loggedInPage }, use) {
        const getColumnLocator = (columnName) => {
            const column = loggedInPage.locator('h2', { hasText: columnName });
            return column.locator('xpath=following-sibling::*[1]');
        };
        yield use(getColumnLocator);
    }),
});
export { expect } from '@playwright/test';
