import { defineConfig } from "@playwright/test";

const port = Number(process.env.PORT ?? 3100);
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;   // only needed where the bundled browser is not installed

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
    launchOptions: { executablePath, args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] },
  },
  webServer: { command: `npx next start -p ${port}`, port, reuseExistingServer: true, timeout: 60_000 },
});
