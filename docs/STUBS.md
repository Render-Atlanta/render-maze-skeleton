# Stub Index

The game is fully implemented **except player movement** (and an optional power
mode). Search `src/main.js` for `TODO(attendee)` — they cluster in two gaps.

## Gap 1 — Player movement (main · `specs/01-player-movement.md`)

| Method (in `src/main.js`) | What's stubbed | Acceptance test |
|---|---|---|
| `press(name)` | Records `heldDir` only — add instant-reverse + start-from-idle | "instant reverse flips direction in place" |
| `movePlayer(dt)` | No-op — implement held-to-move with stop-on-release | "held-to-move: advances while held…" |

## Gap 2 — Power mode / eat-the-adversaries (stretch · `specs/02-power-mode.md`)

| Method (in `src/main.js`) | What's stubbed | Acceptance test |
|---|---|---|
| `collect()` — `o` branch | No-op — score +50, start power mode | "power pellet awards +50 and activates power mode" |
| `checkCollisions()` — powered branch | No-op — eat blocker, combo 100→800, respawn | "eating a blocker during power mode…" |

## Already implemented (was stubbed; restored from the reference)

These run on a fresh clone — read them as worked examples (`specs/reference/`),
don't rewrite them:

- `canMove()` — wall blocking (shared; the blockers roam with it)
- `chooseDir()` — blocker AI (chase / patrol / wander, flee when powered)
- `collect()` `.` branch + the win trigger in `update()` — dot pickup + win
- `checkCollisions()` loss branch — lose-on-contact (the sitting-duck stakes)

## The rest of the shell (never stubbed)

`preload`, `create`, `buildBoard`, `drawWalls`, `syncSprites`, `popCollect`,
`floatText`, `cx/cy/ex/ey`, `moveEnemy`, `startGame`, `restart`, `pickTheme`,
`setDifficulty`, `pauseToggle`, `resume`, `respawn`, `endGame`, `bindControls`,
`holdDir`, `releaseDir`, the entire `UI` class, and config (`MAZE`, `THEMES`,
`DIRS`, `DIFF`, `KEYMAP`, asset pipeline).

## Map to the finished reference

Derived 1:1 from `Render-Atlanta/renderatl-demos` → `workshops/render-maze-phaser`.
Names, maze, themes, and constants match — diff against
`workshops/render-maze-phaser/src/main.js` if you get stuck.
