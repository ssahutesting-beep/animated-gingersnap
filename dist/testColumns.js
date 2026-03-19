var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import fs from 'fs';
import { expect, test } from './fixtures/pageFixture.js';
const testData = JSON.parse(fs.readFileSync('./tests/data.json', 'utf-8'));
test.describe('Asana Demo App - Data Driven Tests', () => {
    for (const data of testData) {
        test(`Verify "${data.task}" in '${data.column}' with tags: [${data.tags}]`, (_a) => __awaiter(void 0, [_a], void 0, function* ({ loggedInPage, getColumnLocator }) {
            yield loggedInPage.click(`text=${data.app}`);
            const column = getColumnLocator(data.column);
            yield expect(column).toBeVisible();
            yield expect(column).toContainText(data.task);
            for (const tag of data.tags) {
                yield expect(column).toContainText(tag);
            }
        }));
    }
});
