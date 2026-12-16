import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  timeout: 20000,
  use: {
    baseURL: "http://localhost:4173",
    launchOptions: existsSync("/usr/bin/chromium")
      ? { executablePath: "/usr/bin/chromium" }
      : {},
  },
  webServer: {
    reuseExistingServer: true,
    command: "npm run preview -- --port 4173 --strictPort",
    url: "http://localhost:4173",
  },
});
