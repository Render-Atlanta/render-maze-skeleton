import { test, expect } from "@playwright/test";

// ===========================================================================
// ATTENDEE ACCEPTANCE TESTS
//
// Each test below is declared with `test.fixme(...)`, so Playwright reports it
// as SKIPPED — that's why CI is green even though the gameplay isn't built yet.
//
// As you implement a spec, change that test's `test.fixme(` to `test(` and run
// `npm test`. Green means that behavior is done and matches the finished
// reference (renderatl-demos/workshops/render-maze-phaser). See docs/STUBS.md
// for which method + spec each test corresponds to.
//
// Suggested order: walls → movement → collectibles → power mode → blockers/loss → win.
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

// ---- specs/01-player-movement-and-walls.md ----

test.fixme("walls block movement", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const blocked = await page.evaluate(() => {
    const s = window.__scene;
    // From start (1,1), up is a wall (row 0 is all '#').
    return s.canMove(s.player.row, s.player.col, { row: -1, col: 0 });
  });
  expect(blocked).toBe(false);
});

test.fixme("held-to-move: advances while held, finishes current tile and STOPS on release", async ({ page }) => {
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

test.fixme("instant reverse flips direction in place", async ({ page }) => {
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

// ---- specs/02-collectibles.md ----

test.fixme("collecting a regular wing awards +10 and decrements the count", async ({ page }) => {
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

test.fixme("clearing all collectibles wins the game", async ({ page }) => {
  await boot(page);
  await enterPlaying(page);
  const r = await page.evaluate(() => {
    const s = window.__scene;
    s.left = 0;
    s.update(s.time.now, 16);
    return { phase: s.phase };
  });
  expect(r.phase).toBe("won");
});

// ---- specs/03-power-mode-wet-wing.md ----

test.fixme("power pellet awards +50 and activates power mode", async ({ page }) => {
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

test.fixme("eating a blocker during power mode awards a combo and respawns it", async ({ page }) => {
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

// ---- specs/04-blockers-and-loss.md ----

test.fixme("colliding with a blocker without power loses a life; zero lives loses the game", async ({ page }) => {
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

test.fixme("blockers choose a valid open direction to move", async ({ page }) => {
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
