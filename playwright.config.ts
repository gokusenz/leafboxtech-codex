import { defineConfig } from "@playwright/test";

const port = process.env.DEV_PORT || "3000";

export default defineConfig({
  testDir: "tests/visual",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 1280, height: 720 }
  },
  webServer: {
    command: "pnpm dev",
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000
  }
});
