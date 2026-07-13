# RenderMaze — Product Spec (Overview)

> ✅ **`workshop-solution` — the finished state.** Level progression is implemented and
> the harness is installed (`npm run check` → 16 passed, 0 skipped). Everything below
> describes the game from the `workshop-starter` point of view, where the feature is
> still open. See `README.md` for what this branch adds.

> The umbrella spec. **Branch: `workshop-starter` (Part 3 · Harness Engineering).**
> The game is fully playable here. One feature remains — level progression — and its
> spec is **not in this file**: it's the two skipped acceptance tests in
> `tests/gameplay.spec.js`. Part 3's work is to build the **harness** around them
> (`AGENTS.md`, `feature_list.json`, `PROGRESS.md`, `init.sh`, and a real
> `npm run check` gate — none of which exist in this repo yet), then ship the
> feature through it. Read this for the game's shape; see `README.md` for the loop.

## What the game is

RenderMaze is a held-to-move, Pac-Man-style maze runner on the RenderATL brand.
The player (RenderMan) runs a fixed maze collecting wings, chased by blockers,
with a power-up that briefly flips the blockers from hunters to prey. Clear every
collectible to win; run out of lives to lose.

**On this branch the game runs end to end.** Press START and RenderMan moves, the
wings collect, the power-up flips the blockers, and clearing the board wins. That
last part is the one that's about to change.

It ships with **two interchangeable themes** (chosen on the title screen):

| | **Atlanta Wing Run** | **Workshop Specs** |
|---|---|---|
| Collectible | Crispy Wing | Spec Card |
| Power-up | **Lemon Pepper Wet** wing | **Approved Spec** |
| Power label | "Turnt Up" | "Approved" |
| Blockers | Hookah Smoke, Pollen Cloud, Parking Boot, Peachtree Detour, Construction Cone | Scope Creep, Ambiguous Reqs, Stale Context, Flaky Tests, Unapproved Change |

The board, themes, sprites, HUD, legend, overlays, juice, best score, input
wiring, **player movement, power mode, wall blocking, dot pickup, the win,
blocker AI, and lose-on-contact** are all implemented. You implement **level
progression** — via the harness, not by hand.

## The maze

A 19×19 grid (`MAZE` in `src/main.js`). Characters:

- `#` wall · ` ` empty path · `.` regular collectible · `o` power-up
- `P` player spawn · `A`/`B`/`C`/`D`/`E` blocker spawns

Tiles are `TILE = 32` px. Grid coordinates are `(row, col)`; a direction is
`{row, col}` with values in `{-1, 0, 1}` (see `DIRS`).

## Your work — the active feature

One feature is open: **level progression**. Clearing the board should advance to
the next level instead of ending the run — preserving score and lives, restoring
the collectibles, ramping blocker speed — **until the final level, which still
wins.**

| Gap | Surface | Skipped tests (your acceptance criteria) |
|---|---|---|
| **Level progression** | the win trigger + `eSpeed` in `update()` | "clearing the board advances to the next level", "each level ramps blocker speed" |

On a fresh clone of `workshop-starter`, `npm test` is **14 passed, 2 skipped** — and
exits **0**. The 2 skipped are `test.fixme`, which Playwright reports as *skipped,
not failed*. So the only verification this repo has is green while the feature does
not exist. **Green with tests skipped is the starting line; done is green at 0
skipped**, and nothing in this repo currently knows the difference.

Already-implemented behavior is documented under [`reference/`](./reference) as
worked examples of *finished* specs — read them to see the shape you're aiming for.

## How to work — the loop

Build the harness (`AGENTS.md`, `feature_list.json`, `PROGRESS.md`, `init.sh`, and a
real `npm run check`) → run your `init.sh` and confirm the baseline → read the two
skipped tests → flip one `test.fixme(`→`test(` and **watch it go red** → hand your
agent the harness and ask (in plan mode) for a short plan for that one feature →
**review the plan** → implement inside the scope boundary → run the gate until green
at 0 skipped → record the evidence in `PROGRESS.md` → play it (`npm run dev`).

Constants you'll use: `TILE`, `POWER_MS`, `ENEMY_RESPAWN_MS`, `DIFF`, `DIRS`.
Helpers provided: `this.cx/cy`, `this.ex/ey`, `this.popCollect`, `this.floatText`,
`this.respawn`, `this.endGame`, and **`this.canMove`**.
