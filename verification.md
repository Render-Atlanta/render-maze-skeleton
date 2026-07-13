# render-maze Verification

> **Reference answer.** `workshop-starter` has no verification gate at all — only `npm test`.
> Defining one is part of the exercise. This is what we defined; yours may differ, as long
> as it is *one* command that means "shippable".

## Required Check

```sh
npm run check
```

Exactly one command a reviewer, a teammate, or your agent runs to know whether the repo is in a shippable state. It is:

```json
"check": "npm run build && npm test"
```

— the production build first, then the Playwright acceptance suite.

The build is not redundant with the suite. Playwright's `webServer` runs against a *pre-built* bundle, so a bad import or a syntax error surfaces as a confusing server timeout rather than as the compile error it actually is. Cheap static check first, slow behavioral check second — the same shape as Beat Lab's `hygiene && typecheck && test`.

Do not report the feature done on the strength of `npm test` alone, and do not add a second gate. One command, or the harness has no verification subsystem.

## What "green" means here — read this twice

`npm test` on `workshop-starter` is **green before anyone writes a line of code**:

```text
14 passed, 2 skipped
```

That is not a bug and it is not "done". The two level-progression tests ship as `test.fixme(...)`, and Playwright reports a fixme as **skipped, not failed**. So the suite exits 0 while the active feature does not exist.

This is the single most important thing about verification in this repo: **green with tests skipped is the starting line.** Done is green with **0 skipped**.

A gate that cannot tell those two apart is not a gate. That is why `init.sh` reads the *skip count*, not just the exit code — and refuses to proceed if the acceptance tests have gone missing from the file entirely. A suite that passes because it stopped testing the feature is the worst outcome of all, and the easiest one to miss.

## Level Progression Acceptance

Three tests define done for the active feature (verbatim from `feature_list.json`):

- `test.fixme` — **"clearing the board advances to the next level"**: a run starts on level 1 of a `maxLevel` > 1; clearing all wings sets level to 2, restores the collectibles, keeps the phase out of `"won"`, and preserves score and lives.
- `test.fixme` — **"each level ramps blocker speed"**: `levelSpeedFactor()` rises with the level.
- ✅ already green — **"clearing the board on the final level wins the game"**: clearing at `maxLevel` still ends the run in `"won"`. **It must stay green.** Advancing forever is not the feature; the run has to remain winnable.

Flip each `test.fixme(...)` to `test(...)` once the behavior is implemented. A fixme that stays a fixme is not evidence of anything.

## Completion Evidence

Record the following in `PROGRESS.md` before claiming the feature is done:

- command run
- pass/fail result — **including the skip count**
- files changed
- remaining risk
- next feature candidate

No "done" without a green `npm run check` at 0 skipped and a `PROGRESS.md` note.
