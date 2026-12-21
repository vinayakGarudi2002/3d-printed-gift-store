import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    baseURL: process.env.KISSA_BASE_URL || "http://127.0.0.1:5173",
  },
  expect: { timeout: 20000 },
  webServer: process.env.KISSA_BASE_URL
    ? undefined
    : {
        command: "npm run dev",
        url: "http://127.0.0.1:5173",
        reuseExistingServer: true,
        env: {
          KISSA_TEST: "1",
          LOCAL_DEVELOPMENT: "true",
          BUSINESS_WHATSAPP: "919000000000",
        },
      },
});
