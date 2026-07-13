# Stub Index

> ✅ **`workshop-solution` — nothing here is stubbed.** Level progression is implemented
> and the harness is installed. This file is kept as the map of what *was* open on
> `workshop-starter`; the "❌ missing" table below is the starter's state, not this one.

> **Branch:** `workshop-starter` (Part 3 · Harness Engineering).
> On this branch there are **no `TODO(attendee)` stubs left in `src/main.js`** —
> and that is deliberate. See "Why there's no stub" below.
> For the Part 1 stubs (movement, power mode), see `main`.

## The one gap: level progression (the active feature)

Clearing the board should advance to the next level instead of ending the run —
increment the level, restore the collectibles, preserve score and lives, reset
positions, ramp blocker speed, show a level indicator — **until the final level,
which still wins.**

| Surface (in `src/main.js`) | What's missing | Acceptance test |
|---|---|---|
| The win trigger in `update()` — `src/main.js:294` | `if(this.left<=0) this.endGame(true)` always ends the run; it should advance instead, except on the final level | "clearing the board advances to the next level" (`test.fixme`) |
| Blocker speed in `update()` — `src/main.js:287` | `eSpeed` doesn't scale with the level | "each level ramps blocker speed" (`test.fixme`) |
| — | Nothing tracks `level` / `maxLevel`, and there is no `advanceLevel()` or `levelSpeedFactor()` | both of the above |

**The trap:** `buildBoard()` is the obvious way to restore the collectibles for a
new level, and it **resets `score` and `lives`** (`src/main.js:196`). The
acceptance test pins both — score and lives must survive the level change. This is
exactly the kind of quiet regression the gate exists to catch.

## Why there's no stub

Parts 1 and 2 handed you a `TODO(attendee)` comment block with the shape of the
answer in it. Part 3 doesn't — because **writing down what the agent needs is the
exercise.** That's the harness, and none of it exists in this repo yet:

| Subsystem | File to write | |
|---|---|---|
| Instructions | `AGENTS.md` | ❌ missing |
| Scope | `feature_list.json` | ❌ missing |
| State | `PROGRESS.md` | ❌ missing |
| Lifecycle | `init.sh` | ❌ missing |
| Verification | `npm run check` | ❌ missing — `npm test` is all there is |

The feature's acceptance criteria are the two `test.fixme` tests in
[`tests/gameplay.spec.js`](../tests/gameplay.spec.js).

If your agent can't ship the feature from the harness you wrote, the harness is
the thing that's broken — not the agent. Fix the harness.

## Scope boundary

Modify **only** the win/level path. Do **not** touch:

- movement — `press()` / `movePlayer()`
- loss — `checkCollisions()`
- blocker AI — `chooseDir()`

If the feature seems to require touching those, stop and reconsider the approach.

## Already implemented (read as worked examples, don't rewrite)

These are green on this branch — including the two gaps from Parts 1 and 2:

- `press()` / `movePlayer()` — held-to-move + instant reverse *(the Part 1 gap)*
- `collect()` `'o'` branch + powered `checkCollisions()` — power mode *(the Part 2 gap)*
- `canMove()` — wall blocking
- `chooseDir()` — blocker AI (chase / patrol / wander, flee when powered)
- `collect()` `.` branch + the win trigger — dot pickup + win
- `checkCollisions()` loss branch — lose-on-contact

Reference specs for the pre-built behavior live under
[`specs/reference/`](../specs/reference).

## Optional stretch — AutoSprite player animation

Only for groups whose level progression is green at **0 skipped**. Assets are
already committed under `assets/autosprite/`; do not generate art live. See
[`specs/stretch/03-autosprite-player-animation.md`](../specs/stretch/03-autosprite-player-animation.md).
