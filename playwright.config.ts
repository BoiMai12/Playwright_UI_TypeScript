import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// 1. Select environment (default: dev)
const testEnv = process.env.TEST_ENV || 'staging';

// 2. Load environment file
dotenv.config({
  path: path.resolve(process.cwd(), `ENV/.env.${testEnv}`)
});

export const STORAGE_STATE = 'playwright/.auth/user.json';
// 3. Configure Playwright
export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: process.env.BASE_URL,
    navigationTimeout: 30000, // Page navigation: 30s
    actionTimeout: 10000,     // Click, fill, etc.: 10s
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {name: 'setup', testMatch: /.*\.setup\.ts/},
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'], 
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup']
    },
  ],

  reporter: 'html',
});
