# RenderMaze — Workshop Skeleton

A **deliberately-incomplete** maze runner for the RenderATL University
**Spec-Driven Development** workshop. You start from a working game *shell* —
the maze renders, themes switch, the HUD and legend are live — and implement the
**gameplay** yourself, one spec at a time, using an AI coding agent.

This is the skeleton. The finished reference it's derived from lives in
`Render-Atlanta/renderatl-demos` at `workshops/render-maze-phaser` — compare
against it when you get stuck.

> Built with [Phaser 3](https://phaser.io) + [Vite](https://vitejs.dev). Plain
> npm — no monorepo, no framework setup. Clone it and go.

---

## The exercise

The shell is done for you — and so is almost all of the game. The maze renders,
wings collect, the win fires, and the **blockers roam and hunt you**. The one
thing missing: **player movement**. RenderPac-Man is a sitting duck until you
wire the arrow keys.

Your assignment is one spec:

1. **Player movement** (held-to-move + instant reverse) — `press()`, `movePlayer()`

…with an optional stretch once you survive:

2. **Power mode** (eat the adversaries) — the `o` branch of `collect()` + the
   powered branch of `checkCollisions()`

Each gap has acceptance tests in
[`tests/gameplay.spec.js`](./tests/gameplay.spec.js). The overview lives in
[`specs/00-overview.md`](./specs/00-overview.md), and already-built behavior is
documented under [`specs/reference/`](./specs/reference) as worked examples.
For the movement and power-mode gaps, write or confirm the small behavior spec
from the skipped tests before implementing.

See [`docs/STUBS.md`](./docs/STUBS.md) for the exact method → spec → test map.

---

## Workshop flow

For Workshop 2 Loop Engineering, start with [`AI_WORKFLOW.md`](./AI_WORKFLOW.md)
and [`WORKSHOP_PROGRESS.md`](./WORKSHOP_PROGRESS.md). For each behavior, the loop
is:

1. **Pick one skipped behavior** in `tests/gameplay.spec.js`.
2. **Read the context** in `docs/STUBS.md`, `specs/00-overview.md`, the matching
   tests, and the matching stub.
3. **Write or confirm acceptance notes** from the skipped tests.
4. **Feed that context to your AI coding agent** and ask for a short implementation plan
   for that *one* spec only.
5. **Implement the stub** in `src/main.js` (replace the `TODO(attendee)` body).
6. **Turn on the acceptance test**: in `tests/gameplay.spec.js`, change that
   behavior's `test.fixme(` to `test(`.
7. **Run `npm test`** — green means it matches the reference.
8. **Record evidence** in `WORKSHOP_PROGRESS.md`.
9. **Run the game** (`npm run dev`) and play it to feel the behavior.
10. Repeat for the next behavior only after evidence is recorded.

Suggested order (each builds on the last):

> Part A: **player movement** (the main gap). Stretch: **power mode**.
> Optional polish stretch: **AutoSprite RenderMan animation** after the game is
> complete.

---

## Run it

```sh
npm install
npm run dev        # http://127.0.0.1:5173 — play the game
```

```sh
npm run build      # production bundle in bundle/
npm test           # Playwright acceptance suite
```

When you first clone this, `npm test` shows **10 passing** and **4 skipped** —
the game already works except player movement. The 4 skipped are your two gaps
(movement, then power mode). Flip each `test.fixme`→`test` as you implement.
Movement alone gets you to 12 passing; the stretch finishes all 14.

### Optional visual polish stretch

The repo includes pre-generated AutoSprite sheets under
[`assets/autosprite/`](./assets/autosprite):

- `renderman-idle.png`
- `renderman-run-up.png`
- `renderman-run-down.png`
- `renderman-run-left.png`
- `renderman-run-right.png`

Use [`specs/stretch/03-autosprite-player-animation.md`](./specs/stretch/03-autosprite-player-animation.md)
only after the movement and power-mode loops are green. This stretch replaces the
static Pac-Man-style SVG with a directional RenderMan sprite. Do not call
AutoSprite live during the workshop; the assets are already committed so the
exercise stays focused on wiring, verification, and visual QA.

### Enabling CI

A ready-to-use GitHub Actions workflow ships at [`docs/ci/tests.yml`](./docs/ci/tests.yml).
To run the suite on every push/PR, recreate it at `.github/workflows/tests.yml`
(on GitHub: **Add file → Create new file**, paste the template's contents,
commit). It's parked under `docs/ci/` only because the first push was made with a
token lacking the `workflow` scope.

---

## Useful prompt

```text
Read AI_WORKFLOW.md, WORKSHOP_PROGRESS.md, docs/STUBS.md, specs/00-overview.md,
tests/gameplay.spec.js, and only the player movement stubs in src/main.js.
Give me a short plan for Gap 1 only, then wait for approval before editing.
```

---

## Controls

- **Arrow keys / WASD** — hold to move (the player only moves while held).
- **Space** — pause / resume.
- **On-screen D-pad** — touch controls (hold to move).
- Title screen: switch theme (**Workshop Specs** ↔ **Atlanta Wing Run**) and
  difficulty (**Chill / Normal / Spicy**).

> Note: on a fresh clone the player doesn't respond yet — *writing the spec* for
> that movement (from its failing tests) and implementing it is your Part A task.

## Why it's built this way

`vite.config.js` sets `build.assetsInlineLimit: 0` on purpose — otherwise Vite
inlines the small SVG sprites as data URIs, which Phaser's SVG loader rejects, and
the production bundle boots blank. The Playwright suite runs serialized
(`workers: 1`) and asserts on synchronous `window.__scene` state rather than
animation timing — Phaser's delta-driven clock flakes under parallel/timed
assertions. Leave both as-is.
