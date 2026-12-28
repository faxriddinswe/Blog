import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests", fullyParallel: true, workers: 4, timeout: 20_000,
  use: { baseURL: "http://localhost:4328", channel: "chrome",
    // A returning Uzbek reader; the first-visit test starts empty.
    storageState: { cookies: [], origins: [{ origin: "http://localhost:4328", localStorage: [{ name: "lang", value: "uz" }] }] } },
  webServer: { command: "pnpm astro preview --port 4328", url: "http://localhost:4328", reuseExistingServer: true },
});
