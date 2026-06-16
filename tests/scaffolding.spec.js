import { test, expect } from "@playwright/test";

// Scaffolding regression suite — tests ONLY the behavior that ships working in
// the skeleton (boot, title state, theme switching, difficulty, pause). These
// must stay GREEN: they guard the shell attendees build on top of. The gameplay
// you implement is covered by tests/gameplay.spec.js (skipped until you build it).
//
// Every assertion reads synchronous game state via window.__scene, so the suite
// is immune to the rAF / game-clock-lag flakiness of Phaser + Playwright.

// Console noise we never want to fail a boot on: third-party font CDN fetches,
// favicon 404s, and headless-Chromium WebGL/GPU chatter. A real script failure
// surfaces as a `pageerror` or a non-matching console error, so it is still caught.
const BENIGN_ERROR =
  /favicon|fonts\.(googleapis|gstatic)\.com|Failed to load resource|net::ERR|ERR_|WebGL|GPU stall|AudioContext/i;

async function boot(page) {
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" && !BENIGN_ERROR.test(msg.text())) {
      errors.push(`console: ${msg.text()}`);
    }
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${String(err)}`));
  await page.goto("/");
  // create() assigns window.__scene once the scene boots.
  await page.waitForFunction(() => !!window.__scene, null, { timeout: 15_000 });
  return errors;
}

test.describe.configure({ mode: "serial" });

test("boots clean on the Atlanta title screen with collectibles counted", async ({ page }) => {
  const errors = await boot(page);
  const state = await page.evaluate(() => {
    const s = window.__scene;
    return {
      phase: s.phase,
      theme: s.selTheme,
      left: s.left,
      lives: s.lives,
      title: !document.getElementById("titleScreen").hidden,
      themeTag: document.getElementById("themeTag").textContent,
      leftLabel: document.getElementById("leftLabel").textContent,
    };
  });
  expect(errors, `console errors: ${errors.join(" | ")}`).toEqual([]);
  expect(state.phase).toBe("title");
  expect(state.theme).toBe("atlanta");
  expect(state.left).toBeGreaterThan(100);
  expect(state.lives).toBe(3);
  expect(state.title).toBe(true);
  expect(state.themeTag).toBe("Atlanta Wing Run");
  expect(state.leftLabel).toBe("Wings");
});

test("startGame enters the READY phase", async ({ page }) => {
  await boot(page);
  const phase = await page.evaluate(() => {
    window.__scene.startGame();
    return window.__scene.phase;
  });
  expect(phase).toBe("ready");
});

test("theme switch to Workshop swaps labels, deck, and legend", async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    s.pickTheme("workshop");
    return {
      theme: s.theme,
      themeTag: document.getElementById("themeTag").textContent,
      leftLabel: document.getElementById("leftLabel").textContent,
      collectibleItems: document.getElementById("collectibleLegend").children.length,
      enemyItems: document.getElementById("enemyLegend").children.length,
      firstCollectibleName: document.querySelector("#collectibleLegend .nm").textContent,
    };
  });
  expect(r.theme).toBe("workshop");
  expect(r.themeTag).toBe("Workshop Specs");
  expect(r.leftLabel).toBe("Specs");
  expect(r.collectibleItems).toBe(2);
  expect(r.enemyItems).toBeGreaterThanOrEqual(4);
  expect(r.firstCollectibleName).toBe("Spec Card");
});

test("difficulty buttons set the active difficulty", async ({ page }) => {
  await boot(page);
  const diff = await page.evaluate(() => {
    document.querySelector('[data-diff="spicy"]').click();
    return window.__scene.difficulty;
  });
  expect(diff).toBe("spicy");
});

test("pause toggles between playing and paused", async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    s.startGame();
    s.phase = "playing"; // skip the READY countdown deterministically
    s.pauseToggle();
    const paused = s.phase;
    s.pauseToggle();
    const resumed = s.phase;
    return { paused, resumed };
  });
  expect(r.paused).toBe("paused");
  expect(r.resumed).toBe("playing");
});
