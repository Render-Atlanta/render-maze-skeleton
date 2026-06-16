import { defineConfig, devices } from "@playwright/test";

// Regression harness for the standalone RenderMaze skeleton.
//
// Unlike the in-monorepo reference (which resolves Phaser/Vite from a sibling
// workshop), this is a self-contained repo: `vite` is a direct dependency,
// resolved from this repo's own node_modules via `npx`. Tests drive the running
// game through the in-page `window.__scene` API and assert on SYNCHRONOUS game
// state, never on rAF / wall-clock timing — and the suite runs serialized
// (workers: 1) — to avoid the documented Phaser+Playwright game-clock flakiness.
const PORT = 4180;

export default defineConfig({
  testDir: "tests",
  timeout: 30_000,
  expect: { timeout: 10_000 },
  // One worker: each test boots a full Phaser game whose clock is delta-driven;
  // concurrent games starve each other and flake.
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1280, height: 900 },
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Always build + serve a fresh production bundle, so the suite exercises the
    // real bundle (not a dev server on raw source).
    command: `npx vite build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
