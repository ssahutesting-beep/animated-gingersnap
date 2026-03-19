import fs from 'fs';
import {expect, test} from './fixtures/pageFixture.js';

const testData = JSON.parse(fs.readFileSync('./tests/data.json', 'utf-8'));

test.describe('Asana Demo App - Data Driven Tests', () => {
    for (const data of testData) {
        test(`Verify "${data.task}" in '${data.column}' with tags: [${data.tags}]`, async ({ loggedInPage, getColumnLocator }) => {
            await loggedInPage.click(`text=${data.app}`);

            const column = getColumnLocator(data.column);
            await expect(column).toBeVisible();

            await expect(column).toContainText(data.task);

            for (const tag of data.tags) {
                await expect(column).toContainText(tag);
            }
        });
    }
});