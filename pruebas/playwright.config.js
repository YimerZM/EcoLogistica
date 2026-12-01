const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: ".",
  timeout: 30000,
  use: {
    baseURL: "http://127.0.0.1:8765",
  },
  webServer: {
    command: "python -m ecologistica",
    cwd: "../src/backend",
    url: "http://127.0.0.1:8765",
    reuseExistingServer: true,
  },
});
