import path from "node:path";
import dotenv from "dotenv";
import { defineConfig } from "@playwright/test";

// Load the shared .env from the repo root.
dotenv.config({ path: path.resolve(__dirname, "../.env") });

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  retries: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.AKEYLESS_CONSOLE_URL ?? "https://console.akeyless.io",
    // Trace/screenshots only when something goes wrong; mask secret values in tests before capture.
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
});
