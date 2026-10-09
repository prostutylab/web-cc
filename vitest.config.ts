import path from "node:path";
import { defineConfig } from "vitest/config";

// Unit tests for the rules in src/lib and the API input checks. They run in
// plain Node (no browser, no database). `npm test` runs them once.
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
  },
});
