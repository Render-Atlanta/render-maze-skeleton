# render-maze Agent Instructions

> **You are on `workshop-solution` — this file is the reference answer.**
>
> `workshop-starter` has no `AGENTS.md`. Writing one is the exercise; this is a worked
> example of what a good one looks like, not a file to copy blindly. Yours should read
> like *your* repo.
>
> Level progression is already implemented here (`advanceLevel()` / `levelSpeedFactor()`
> in `src/main.js`) and `npm run check` is green at **16 passed, 0 skipped**. So the
> "Active Feature" section below describes work that is **done** on this branch, and the
> line numbers under "Verified Anchors" are `workshop-starter`'s — implementing the
> feature moved them. Both are correct for the branch this harness was written *for*.

## Repo Map

Phaser 3 + Vite maze runner; game logic in `src/main.js`; Playwright acceptance in `tests/gameplay.spec.js`; specs in `specs/`.

## How to Run

```sh
./init.sh       # run this FIRST — installs deps and asserts the baseline
npm run dev     # local playtest at the Vite dev server
npm run check   # THE GATE — production build + the full acceptance suite
npm test        # the acceptance suite alone (skips the build)
```

`npm run check` is the one command that says whether this repo is shippable. Prefer it to `npm test`: the build catches a whole class of breakage (a bad import, a syntax error, an asset the bundler rejects) that the tests, which run against a pre-built bundle, would never reach.

## Active Feature: Level Progression

Clearing the board should advance to the next level instead of ending the run — increment the level, restore the collectibles, preserve score and lives, reset positions, ramp blocker speed, show a level indicator — **until the final level, which still wins.**

**Scope boundary:** Modify only the win/level path. Do NOT touch movement (`press`/`movePlayer`), loss (`checkCollisions`), or blocker AI (`chooseDir`). If a change to this feature seems to require touching those areas, stop and reconsider the approach — it is out of scope.

## Verified Anchors

- Win trigger: `if(this.left<=0) this.endGame(true)` — `src/main.js:294`
- Enemy speed: `const eSpeed = (powered?1.95:3.15) * (DIFF[this.difficulty]||1);` — `src/main.js:287`
- `buildBoard()` resets `score`/`lives` — `src/main.js:196`

That last anchor is the trap. `buildBoard()` is the obvious way to restore the collectibles for a new level, and it resets score and lives on its way through. The acceptance test pins both: score and lives must survive the level change.

## Definition of Done

`npm run check` green, **with 0 skipped**, and `PROGRESS.md` updated. No exceptions.

Green with tests still skipped is the *starting* line, not the finish line — see the Stub Idiom below.

## Stub Idiom

The two level-progression tests ship as `test.fixme(`. Playwright reports a fixme as **skipped, not failed**, which is why a fresh clone of `workshop-starter` is green while the feature is entirely unimplemented.

Flip each `test.fixme(` to `test(` in `tests/gameplay.spec.js` as you implement it, and watch it go red before you make it green. A fixme that stays a fixme is not evidence of anything — and neither is a suite you quietly deleted a test from.
