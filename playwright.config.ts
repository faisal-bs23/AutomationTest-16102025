import {defineConfig} from '@playwright/test';

export default defineConfig({
    testDir: 'src/tests/',
    fullyParallel: false,
    workers: 5,
    reporter: [['html', { outputFolder: 'playwright-report' }]],
    projects: [
        {
            name: 'setup',
            testMatch: /.*global\.setup\.ts/,
            use: {
                baseURL: process.env.BASE_URL,
                screenshot: "only-on-failure",
                video: "retain-on-failure",
                headless: false,
                browserName: "chromium",
            },
            teardown: 'teardown'
        },


        {
            name: 'teardown',
            testMatch: /.*global\.teardown\.ts/,
            use: {
                baseURL: process.env.BASE_URL,
                screenshot: "only-on-failure",
                video: "retain-on-failure",
                headless: false,
                browserName: "chromium",
            }
        },

        {
            name: 'e2e',
            use: {
                baseURL: process.env.BASE_URL,
                screenshot: "only-on-failure",
                video: "retain-on-failure",
                headless: false,
                browserName: "chromium",
                //storageState: 'storageState.json'
            },
            //dependencies: ['setup']
        }

    ]
});

