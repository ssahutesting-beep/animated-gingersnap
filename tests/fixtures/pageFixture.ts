import {loginTest} from './loginFixture.js';
import {Page} from '@playwright/test';

type PageHelpers = {
    getColumnLocator: (columnName: string) => ReturnType<Page['locator']>;
};

export const test = loginTest.extend<PageHelpers>({
    getColumnLocator: async ({ loggedInPage }, use) => {
        const getColumnLocator = (columnName: string) => {

            const column = loggedInPage.locator('h2', { hasText: columnName });

            return column.locator('xpath=following-sibling::*[1]');
        };

        await use(getColumnLocator);
    },
});

export { expect } from '@playwright/test';