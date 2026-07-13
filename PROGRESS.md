# render-maze Harness Progress

Add one entry per implementation or verification pass. Newest entry on top.

The point of this file is that "done" has to be *evidence*, not a claim. Paste what the
command actually printed — including the skip count, which is the number that decides
whether green means "starting line" or "finished".

> **This is `workshop-solution`.** It is what the loop was supposed to produce. Diff it
> against `workshop-starter` to see the whole change: `git diff workshop-starter -- src/main.js`.

## Session — level-progression complete

- Feature: level-progression
- Command run: `npm run check`
- Result: PASS — **16 passed, 0 skipped**, exit 0. Both level-progression tests are
  flipped from `test.fixme` to `test` and passing. "clearing the board on the final level
  wins the game" is still green, which is the one that matters: the feature made the run
  *longer*, not unwinnable.
- Files changed: `src/main.js` (`advanceLevel()`, `levelSpeedFactor()`, `level`/`maxLevel`,
  the win trigger, the `eSpeed` multiplier), `tests/gameplay.spec.js` (flipped the 2 fixmes).
- Remaining risk: `MAX_LEVEL` is 3 and `LEVEL_SPEED_STEP` is 0.15 — both are guesses that
  have never been playtested against a real room. Blocker speed compounds, so level 3 may be
  unfairly fast on Spicy difficulty. The gate cannot catch "not fun"; only playing it can.
- Next feature candidate: bonus-wing

## Session — baseline (shipped with the branch)

- Feature: level-progression
- Command run: `./init.sh` → `npm run check`
- Result: PASS — **14 passed, 2 skipped**, exit 0. The 2 skipped were the level-progression
  acceptance tests (`test.fixme`), so that green was the *starting line*, not done.
- Files changed: none — the untouched `workshop-starter` baseline.
- Remaining risk: the level path was not implemented.
- Next feature candidate: —
