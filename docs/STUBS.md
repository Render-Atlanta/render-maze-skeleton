# Stub Index

Every gameplay surface that's intentionally left incomplete in `src/main.js`,
the spec that implements it, and the acceptance test(s) it turns green. Search
`src/main.js` for `TODO(attendee)` to jump to each one.

| # | Method (in `src/main.js`) | What's stubbed | Spec | Acceptance test (`tests/gameplay.spec.js`) |
|---|---|---|---|---|
| 1 | `canMove(row, col, d)` | Returns `false` always — implement the wall test | [01](../specs/01-player-movement-and-walls.md) | "walls block movement" |
| 2 | `press(name)` | Records `heldDir` only — add instant-reverse + start-from-idle | [01](../specs/01-player-movement-and-walls.md) | "instant reverse flips direction in place" |
| 3 | `movePlayer(dt)` | No-op — implement held-to-move with stop-on-release | [01](../specs/01-player-movement-and-walls.md) | "held-to-move: advances while held…" |
| 4 | `collect(row, col)` — `.` branch | No-op — score +10, decrement `left`, clear tile + sprite | [02](../specs/02-collectibles.md) | "collecting a regular wing awards +10…" |
| 5 | `update()` win trigger | Commented out — call `endGame(true)` when `left <= 0` | [02](../specs/02-collectibles.md) | "clearing all collectibles wins the game" |
| 6 | `collect(row, col)` — `o` branch | No-op — score +50, start power mode (`powerUntil`, `eatChain`) | [03](../specs/03-power-mode-wet-wing.md) | "power pellet awards +50 and activates power mode" |
| 7 | `checkCollisions()` — powered branch | No-op — eat blocker, combo 100→800, respawn it | [03](../specs/03-power-mode-wet-wing.md) | "eating a blocker during power mode…" |
| 8 | `chooseDir(e)` | Returns `null` — implement chase/patrol/wander + flee | [04](../specs/04-blockers-and-loss.md) | "blockers choose a valid open direction to move" |
| 9 | `checkCollisions()` — loss branch | No-op — lose a life, `respawn()` or `endGame(false)` | [04](../specs/04-blockers-and-loss.md) | "colliding with a blocker without power loses a life…" |

## What is NOT stubbed (the working shell)

These are done — don't rewrite them; call into them:

- **Boot & board:** `preload`, `create`, `buildBoard`, `drawWalls`
- **Rendering:** `syncSprites`, `drawTokens`, `popCollect`, `floatText`, helpers `cx/cy/ex/ey`
- **Enemy movement loop:** `moveEnemy` (it calls your `chooseDir`)
- **Lifecycle:** `startGame`, `restart`, `quitToTitle`, `pickTheme`, `setDifficulty`, `pauseToggle`, `resume`, `respawn`, `endGame`
- **Input wiring:** `bindControls`, `holdDir`, `releaseDir` (they call your `press`)
- **DOM UI:** the entire `UI` class (HUD, overlays, legend, theme/difficulty buttons, lives, power bar)
- **Config/data:** `MAZE`, `THEMES`, `DIRS`, `DIFF`, `KEYMAP`, the asset pipeline

## Map to the finished reference

This skeleton is derived 1:1 from `Render-Atlanta/renderatl-demos` →
`workshops/render-maze-phaser`. Method names, signatures, the maze, themes, and
constants match exactly, so you can diff your implementation against
`workshops/render-maze-phaser/src/main.js` if you get stuck.
