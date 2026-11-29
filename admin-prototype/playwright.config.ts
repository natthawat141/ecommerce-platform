import { defineConfig, devices } from "@playwright/test";

const baseURL =
  "http://127.0.0.1:" + (process.env.MARAURA_PREVIEW_PORT ?? "4176");

export default defineConfig({
  testDir: "tests/e2e",
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview",
    url: baseURL,
    reuseExistingServer: true,
  },
});
