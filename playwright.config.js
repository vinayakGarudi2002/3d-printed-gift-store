import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    baseURL: "http://127.0.0.1:5173",
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: false,
    env: {
      KISSA_TEST: "1",
      LOCAL_DEVELOPMENT: "true",
      BUSINESS_WHATSAPP: "919000000000",
    },
  },
});
