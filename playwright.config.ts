import { defineConfig } from '@playwright/test';
import process from 'node:process';

const basePath = process.env.DEPLOY_BASE_PATH || '/';
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  globalSetup: './tests/setup.ts',
  use: {
    baseURL: `http://127.0.0.1:4321${basePath.replace(/\/$/, '')}/`,
    channel: 'chrome',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
