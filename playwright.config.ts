import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: process.env.PORTFOLIO_BASE_URL ? 120000 : 45000,
  use: {
    baseURL: process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:3107",
    channel: "chrome",
    headless: true,
  },
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile: process.env.PORTFOLIO_BASE_URL
          ? "reports/browser-live-results.json"
          : "reports/browser-results.json",
      },
    ],
  ],
});
