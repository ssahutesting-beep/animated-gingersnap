import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
    testDir: './tests',
    testMatch: 'test*.ts',
    timeout: 30000,
    use: {
        headless: false,
        baseURL: process.env.BASE_URL,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    reporter: [['html', { open: 'never' }], ['list']],
    webServer: {
        command: 'npm run build',
        reuseExistingServer: false,
    },
});