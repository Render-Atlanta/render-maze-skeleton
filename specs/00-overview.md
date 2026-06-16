# RenderMaze — Product Spec (Overview)

> The umbrella spec. The game is **already alive** — you implement one feature
> (and an optional stretch). The specs for those gaps aren't here — **you write
> them.** Read this, then start with player movement.

## What the game is

RenderMaze is a held-to-move, Pac-Man-style maze runner on the RenderATL brand.
The player (RenderMan) runs a fixed maze collecting wings, chased by blockers,
with a power-up that briefly flips the blockers from hunters to prey. Clear every
collectible to win; run out of lives to lose.

**On a fresh clone the whole game runs except one thing: the player can't move.**
Press START and the blockers roam and hunt — but RenderMan is a sitting duck until
you wire his controls. That's your job.

It ships with **two interchangeable themes** (chosen on the title screen):

| | **Atlanta Wing Run** | **Workshop Specs** |
|---|---|---|
| Collectible | Crispy Wing | Spec Card |
| Power-up | **Lemon Pepper Wet** wing | **Approved Spec** |
| Power label | "Turnt Up" | "Approved" |
| Blockers | Hookah Smoke, Pollen Cloud, Parking Boot, Peachtree Detour, Construction Cone | Scope Creep, Ambiguous Reqs, Stale Context, Flaky Tests, Unapproved Change |

The board, themes, sprites, HUD, legend, overlays, juice, best score, input
wiring, **wall blocking, dot pickup, the win, blocker AI, and lose-on-contact**
are all implemented. You implement player movement.

## The maze

A 19×19 grid (`MAZE` in `src/main.js`). Characters:

- `#` wall · ` ` empty path · `.` regular collectible · `o` power-up
- `P` player spawn · `A`/`B`/`C`/`D`/`E` blocker spawns

Tiles are `TILE = 32` px. Grid coordinates are `(row, col)`; a direction is
`{row, col}` with values in `{-1, 0, 1}` (see `DIRS`).

## Your work — you write the specs

Two gaps are stubbed in `src/main.js`, and **there's no spec handed to you for
them — writing the spec is the exercise.** Each gap already has failing acceptance
tests in `tests/gameplay.spec.js`; those are your hidden acceptance criteria.

| Gap | Methods | Failing tests (your acceptance criteria) |
|---|---|---|
| **Player movement** (main) | `press`, `movePlayer` | held-to-move, instant reverse |
| **Power mode** (stretch) | `collect` (`o`), `checkCollisions` (powered) | power +50, eat-combo |

On a fresh clone `npm test` is **10 passed, 4 skipped**. For each gap: read its
failing tests + play the game → have your agent draft a spec → **review it** →
plan → implement → flip its `test.fixme(`→`test(` → green. Movement alone takes
you to 12 passed; the stretch finishes all 14.

Already-implemented behavior is documented under [`reference/`](./reference) as
worked examples of *finished* specs — read them to see the shape you're aiming for.

## How to work — the full loop, per gap

Read the failing tests + play the game → ask your agent (in plan mode) to **draft
the spec** (goal, non-goals, requirements, edge cases, acceptance criteria) →
**review the spec** → ask for a plan → **review the plan** → implement the stubbed
method(s) in `src/main.js` → flip the matching test → `npm test` → play it
(`npm run dev`).

Constants you'll use: `TILE`, `POWER_MS`, `ENEMY_RESPAWN_MS`, `DIFF`, `DIRS`.
Helpers provided: `this.cx/cy`, `this.ex/ey`, `this.popCollect`, `this.floatText`,
`this.respawn`, `this.endGame`, and **`this.canMove`**.
