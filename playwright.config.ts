import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'],
    ['allure-playwright'],
    ['./utils/CustomReporter.ts'],
  ],
  use: {
    screenshot: 'on',
    video: 'on',
  },
});
