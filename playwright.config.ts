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
    headless: false,
    viewport: { width: 1920, height: 1080 },
  },
});
