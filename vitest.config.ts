import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["*/src/**/*.test.{ts,tsx}", "web/scripts/**/*.test.ts"],
  },
});
