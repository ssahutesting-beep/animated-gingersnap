import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    testMatch: /.*\.ts/,
    timeout: 30000,
    use: {
        headless: false,
        baseURL: process.env.BASE_URL,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    reporter: [['html', { open: 'never' }], ['list']],
});