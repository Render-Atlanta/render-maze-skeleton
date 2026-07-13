import { test, expect } from "@playwright/test";

// ===========================================================================
// ACCEPTANCE TESTS — Part 3 (Harness Engineering) starter
//
// The game is fully playable: movement, power mode, the win, the blockers and
// lose-on-contact all work. Those were the Part 1 / Part 2 gaps and they are
// green here. Read them as examples of "done".
//
//   🔨 THE ACTIVE FEATURE — level progression. Its two tests ship as
//      `test.fixme(`, which Playwright reports as SKIPPED, not failed. That is
//      why a fresh clone of this branch is GREEN: the baseline you are asserting
//      is "nothing is broken", not "nothing is left to do".
//
// Fresh clone of workshop-starter: `npm test` → 14 passed, 2 skipped, exit 0.
//
// Read that again — the suite is GREEN while the feature does not exist. `npm test`
// is the only command this repo has, and it will happily tell you everything is fine.
// Building something that can tell those two states apart is Part 3's job: the
// harness (instructions, scope, state, lifecycle, and ONE verification gate).
//
// These two tests are the feature's acceptance criteria. Flip each `test.fixme(` →
// `test(` when you implement it — a fixme that stays a fixme is not evidence of
// anything.
// ===========================================================================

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
  await page.waitForFunction(() => !!window.__scene, null, { timeout: 15_000 });
  return errors;
}

// Put the game into a controllable "playing" state at the player's start tile.
async function enterPlaying(page) {
  await page.evaluate(() => {
    const s = window.__scene;
    s.startGame();
    s.phase = "playing"; // skip the READY countdown deterministically
  });
}

test.describe.configure({ mode: "serial" });

// ---- ✅ walls (provided) · specs/reference/01-walls.md ----

test("walls block movement", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const blocked = await page.evaluate(() => {
    const s = window.__scene;
    // From start (1,1), up is a wall (row 0 is all '#').
    return s.canMove(s.player.row, s.player.col, { row: -1, col: 0 });
  });
  expect(blocked).toBe(false);
});

// ---- ✅ player movement (Part 1 gap — done) ----

test("held-to-move: advances while held, finishes current tile and STOPS on release", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    const startCol = s.player.col;
    // Hold right and advance ~1 tile.
    s.press("right");
    s.movePlayer(0.2);
    const afterHold = s.player.col;
    // Release: clear held input, advance again — should finish the current
    // tile then stop (dir cleared), not drift onward.
    s.heldDir = null;
    s.movePlayer(0.2);
    const afterRelease = s.player.col;
    const dirAfterRelease = s.player.dir;
    // Further updates with no held key must not move the player.
    s.movePlayer(0.2);
    s.movePlayer(0.2);
    const afterIdle = s.player.col;
    return { startCol, afterHold, afterRelease, dirAfterRelease, afterIdle };
  });
  expect(r.afterHold).toBe(r.startCol + 1); // moved while held
  expect(r.afterRelease).toBe(r.afterHold + 1); // finished the tile it was on
  expect(r.dirAfterRelease).toBeNull(); // stopped
  expect(r.afterIdle).toBe(r.afterRelease); // no drift after release
});

test("instant reverse flips direction in place", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    s.press("right");
    s.movePlayer(0.2); // now moving right with some progress
    const before = { col: s.player.col, p: s.player.p };
    s.press("left"); // reverse
    return {
      before,
      dir: s.player.dir,
      heldRow: s.heldDir.row,
      heldCol: s.heldDir.col,
    };
  });
  expect(r.dir).toEqual({ row: 0, col: -1 });
  expect(r.heldCol).toBe(-1);
});

// ---- ✅ collectibles + win (provided) · specs/reference/02-collectibles.md ----

test("collecting a regular wing awards +10 and decrements the count", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    const scoreBefore = s.score;
    const leftBefore = s.left;
    // (1,2) is a regular collectible tile in the maze.
    s.collect(1, 2);
    return { scoreBefore, leftBefore, score: s.score, left: s.left, tile: s.tiles[1][2] };
  });
  expect(r.score).toBe(r.scoreBefore + 10);
  expect(r.left).toBe(r.leftBefore - 1);
  expect(r.tile).toBe(" ");
});

test("clearing the board on the final level wins the game", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    // Put the run on its final level. Before level progression exists there is only
    // one board, so every board is the final board and this is a no-op — which is why
    // this test is green on the starter AND must stay green once you implement the
    // feature. Clearing the LAST level still wins; clearing any earlier one must not.
    if (typeof s.level === "number" && typeof s.maxLevel === "number") s.level = s.maxLevel;
    s.left = 0;
    s.update(s.time.now, 16);
    return { phase: s.phase };
  });
  expect(r.phase).toBe("won");
});

// ---- 🔨 ACTIVE FEATURE: level progression · the Part 3 gap ----
//
// These two are the ONLY tests that define done for this feature. They are
// `test.fixme` — Playwright SKIPS them, so the suite is green while the feature does
// not exist. Flip each to `test(` as you implement it. Do not flip one you have not
// implemented.
//
// Note what the first test pins: score and lives SURVIVE the level change. The
// obvious way to restore the collectibles is to call buildBoard(), and buildBoard()
// resets score and lives (src/main.js:196). Getting one right while breaking the
// other is the trap — and catching that is exactly what a verification gate is for.

test.fixme("clearing the board advances to the next level", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    const levelBefore = s.level;
    s.score = 120;
    s.lives = 2;
    s.left = 0; // board cleared
    s.update(s.time.now, 16); // the win/level path runs here
    return {
      levelBefore,
      level: s.level,
      left: s.left,
      phase: s.phase,
      score: s.score,
      lives: s.lives,
      maxLevel: s.maxLevel,
    };
  });
  expect(r.levelBefore).toBe(1); // a new run starts on level 1
  expect(r.maxLevel).toBeGreaterThan(1); // …and there is more than one level to reach
  expect(r.level).toBe(2); // clearing the board advances
  expect(r.left).toBeGreaterThan(0); // collectibles are restored for the new level
  expect(r.phase).not.toBe("won"); // clearing an early level is not winning the run
  expect(r.score).toBe(120); // score carries over
  expect(r.lives).toBe(2); // and so do lives
});

test.fixme("each level ramps blocker speed", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    // The per-level speed factor blockers are scaled by. It must rise with the level.
    s.level = 1;
    const l1 = s.levelSpeedFactor();
    s.level = 2;
    const l2 = s.levelSpeedFactor();
    s.level = 3;
    const l3 = s.levelSpeedFactor();
    return { l1, l2, l3 };
  });
  expect(r.l2).toBeGreaterThan(r.l1); // level 2 blockers outrun level 1
  expect(r.l3).toBeGreaterThan(r.l2); // and it keeps ramping
});

// ---- ✅ power mode (Part 2 gap — done) ----

test("power pellet awards +50 and activates power mode", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    const scoreBefore = s.score;
    // (1,17) is a power pellet ('o') in the maze.
    s.collect(1, 17);
    return { scoreBefore, score: s.score, powered: s.powerUntil > s.time.now };
  });
  expect(r.score).toBe(r.scoreBefore + 50);
  expect(r.powered).toBe(true);
});

test("eating a blocker during power mode awards a combo and respawns it", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    s.powerUntil = s.time.now + 6000;
    const e = s.enemies[0];
    e.eatenUntil = 0;
    e.row = s.player.row;
    e.col = s.player.col;
    e.dir = null;
    const scoreBefore = s.score;
    s.checkCollisions(s.time.now);
    return { scoreBefore, score: s.score, eaten: e.eatenUntil > s.time.now };
  });
  expect(r.score).toBe(r.scoreBefore + 100); // first eat in chain
  expect(r.eaten).toBe(true);
});

// ---- ✅ blockers + loss (provided) · specs/reference/04-blockers-and-loss.md ----

test("colliding with a blocker without power loses a life; zero lives loses the game", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    s.powerUntil = 0;
    s.lives = 1;
    const e = s.enemies[0];
    e.eatenUntil = 0;
    e.row = s.player.row;
    e.col = s.player.col;
    e.dir = null;
    s.checkCollisions(s.time.now);
    return { lives: s.lives, phase: s.phase };
  });
  expect(r.lives).toBe(0);
  expect(r.phase).toBe("lost");
});

test("blockers choose a valid open direction to move", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    const e = s.enemies[0];
    const dir = s.chooseDir(e);
    return {
      dir,
      open: dir ? s.canMove(e.row, e.col, dir) : false,
    };
  });
  expect(r.dir).not.toBeNull(); // a blocker in an open corridor must pick a direction
  expect(r.open).toBe(true); // and it must be a walkable one
});
