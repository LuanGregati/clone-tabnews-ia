import { loadEnvFile } from "node:process";
import { defineConfig } from "vitest/config";

loadEnvFile(".env.development");

export default defineConfig({
  test: {
    globalSetup: "./tests/global-setup.mjs",
    expect: {
      requireAssertions: true,
    },
    testTimeout: 30000,
    hookTimeout: 60000,
  },
});
