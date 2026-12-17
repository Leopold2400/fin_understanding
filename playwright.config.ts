import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const browserName = process.env.ACADEMY_BROWSER ?? "chromium";
if (!["chromium", "firefox", "webkit"].includes(browserName))
  throw new Error("Unknown browser");
export default defineConfig({
  testDir: "tests",
  workers: 2,
  timeout: 20000,
  use: {
    baseURL: "http://localhost:4173",
    browserName: browserName as "chromium" | "firefox" | "webkit",
    launchOptions:
      browserName === "chromium" && existsSync("/usr/bin/chromium")
        ? { executablePath: "/usr/bin/chromium" }
        : {},
  },
  webServer: {
    reuseExistingServer: true,
    command: "npm run preview -- --port 4173 --strictPort",
    url: "http://localhost:4173",
  },
});
