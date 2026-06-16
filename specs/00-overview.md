# RenderMaze — Product Spec (Overview)

> The umbrella spec. Read this first, then work the four behavior specs in order.
> Each behavior spec names the method(s) you implement and the acceptance test(s)
> it turns green.

## What the game is

RenderMaze is a held-to-move, Pac-Man-style maze runner on the RenderATL brand.
The player (RenderMan) runs a fixed maze collecting items, avoiding blockers, and
grabbing a power-up that briefly flips the blockers from hunters to prey. Clear
every collectible to win; run out of lives to lose.

It ships with **two interchangeable themes** (chosen on the title screen) that
reskin the same mechanics:

| | **Atlanta Wing Run** | **Workshop Specs** |
|---|---|---|
| Collectible | Crispy Wing | Spec Card |
| Power-up | **Lemon Pepper Wet** wing | **Approved Spec** |
| Power label | "Turnt Up" | "Approved" |
| Blockers | Hookah Smoke, Pollen Cloud, Parking Boot, Peachtree Detour, Construction Cone | Scope Creep, Ambiguous Reqs, Stale Context, Flaky Tests, Unapproved Change |

The board, themes, sprites, HUD, legend, overlays, juice (particles, camera
flash/shake, score tween), persistent best score, keyboard + touch input, and
reduced-motion support are **already implemented**. You implement the rules.

## The maze

A 19×19 grid (`MAZE` in `src/main.js`). Characters:

- `#` wall · ` ` empty path · `.` regular collectible · `o` power-up
- `P` player spawn · `A`/`B`/`C`/`D`/`E` blocker spawns

Tiles are `TILE = 32` px. Grid coordinates are `(row, col)`; a direction is
`{row, col}` with values in `{-1, 0, 1}` (see `DIRS`).

## Global acceptance criteria

The game is **done** when all 14 tests in `tests/` pass — the 5 shell tests
(already green) plus the 9 gameplay tests you un-skip. Concretely:

1. **Walls block** — you can never step onto a `#` tile. → `specs/01`
2. **Held-to-move** — the player advances only while a direction is held,
   finishes its current tile on release, and stops with no drift. Instant
   reverse flips in place. → `specs/01`
3. **Collect** — stepping onto `.` scores +10 and removes it; onto `o` scores
   +50 and starts power mode. → `specs/02`, `specs/03`
4. **Win** — collecting the last item ends the round as a win. → `specs/02`
5. **Power mode** — for `POWER_MS`, blockers become edible; eating them scores a
   doubling combo (100→200→400→800). → `specs/03`
6. **Blockers move** — each blocker navigates the maze per its strategy, and
   flees while the player is powered. → `specs/04`
7. **Loss** — touching a blocker while *not* powered costs a life; at zero lives
   the round ends as a loss. → `specs/04`

## How to work

For each behavior spec: read it → ask your agent for a plan for that spec only →
implement the stubbed method(s) in `src/main.js` → flip the matching
`test.fixme(`→`test(` in `tests/gameplay.spec.js` → `npm test` → play it.

Constants you'll use: `TILE`, `POWER_MS`, `ENEMY_RESPAWN_MS`, `DIFF`, `DIRS`.
Helpers already provided: `this.cx/cy` (tile→pixel center), `this.ex/ey`
(interpolated entity pixel position), `this.popCollect`, `this.floatText`,
`this.respawn`, `this.endGame`.
