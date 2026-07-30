import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",

    include: [
      "server/**/*.test.ts",
      "packages/**/*.test.ts",
      "tests/**/*.test.ts",
    ],

    coverage: {
      provider: "v8",
      reporter: [
        "text",
        "html",
        "lcov",
      ],
      exclude: [
        "**/dist/**",
        "**/node_modules/**",
      ],
    },
  },
});