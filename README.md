# RenderMaze — Workshop Solution (Part 3 · Harness Engineering)

> **You are on `workshop-solution` — the finished state.** This is what the Part 3
> loop is supposed to produce: the harness installed, the gate wired, and one
> feature shipped through it.
>
> Doing the workshop? Start on **`workshop-starter`**, which has none of that.
> Looking for the Part 1 spec-driven exercise (where the player can't move)? That's
> `main`.

A maze runner for RenderATL University. Everything below is the reference answer —
**not a file to copy blindly.** A harness that describes *your* repo is the point; a
harness copied from someone else's is just more noise for the agent to ignore.

> Built with [Phaser 3](https://phaser.io) + [Vite](https://vitejs.dev). Plain
> npm — no monorepo, no framework setup.

---

## What's here that isn't on the starter

**1. The harness** — five files, five subsystems:

| Subsystem | File | What it does |
|---|---|---|
| **Instructions** | [`AGENTS.md`](./AGENTS.md) | Repo map, how to run it, and the scope boundary |
| **Scope** | [`feature_list.json`](./feature_list.json) | Exactly ONE active feature, with acceptance criteria |
| **State** | [`PROGRESS.md`](./PROGRESS.md) | Evidence — command, result, files changed, remaining risk |
| **Lifecycle** | [`init.sh`](./init.sh) | Asserts the baseline *before* anything is edited |
| **Verification** | [`verification.md`](./verification.md) | The one gate: `npm run check` |

**2. The gate itself** — `"check": "npm run build && npm test"` in `package.json`.
The starter has only `npm test`.

**3. The feature the harness drove** — level progression: `advanceLevel()` and
`levelSpeedFactor()` in `src/main.js`, on the win/level path only, with both
acceptance tests flipped from `test.fixme` to `test`.

---

## The number that matters

```sh
npm run check
```

```text
16 passed, 0 skipped
```

On `workshop-starter`, `npm test` is **also green** — at 14 passed, **2 skipped** —
because the two level tests ship as `test.fixme`, and Playwright reports a fixme as
*skipped*, not *failed*. The suite passes while the feature does not exist.

> **Green with tests skipped is the starting line. Green at 0 skipped is done.**

Every part of this harness exists to tell those two states apart. `init.sh` reads
the *skip count*, not just the exit code — and refuses to start if the acceptance
tests have gone missing from the file altogether.

---

## For instructors

```sh
git diff workshop-starter -- src/main.js   # the whole feature
git diff workshop-starter                  # the feature + the harness that drove it
```

Run `./init.sh` on this branch and it reports the **done signal** (green, 0 skipped)
rather than the starting line — the same script, reading the same repo, correctly
telling you which of the two you're looking at.

---

## Run it

```sh
./init.sh          # install + assert the baseline
npm run dev        # http://127.0.0.1:5173 — play the game
```

```sh
npm run check      # THE GATE — production build + acceptance suite
npm test           # the acceptance suite alone (skips the build)
npm run build      # production bundle in bundle/
```

### Optional visual polish stretch

The repo includes pre-generated AutoSprite sheets under
[`assets/autosprite/`](./assets/autosprite):

- `renderman-idle.png`
- `renderman-run-up.png`
- `renderman-run-down.png`
- `renderman-run-left.png`
- `renderman-run-right.png`

Use [`specs/stretch/03-autosprite-player-animation.md`](./specs/stretch/03-autosprite-player-animation.md)
only after level progression is green at 0 skipped. This stretch replaces the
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

Once the harness exists, this is the whole handoff — no essay in the chat window,
just a pointer at the repo:

```text
Read AGENTS.md, feature_list.json, and verification.md, then the two skipped
level-progression tests in tests/gameplay.spec.js. Do not read the rest of
src/main.js yet.

Give me a short plan for the active feature only — respecting the scope boundary
in AGENTS.md — then wait for approval before editing anything.
```

If that prompt isn't enough for the agent to work from, the harness is what's
broken, not the agent. Fix the harness.

---

## Controls

- **Arrow keys / WASD** — hold to move (the player only moves while held).
- **Space** — pause / resume.
- **On-screen D-pad** — touch controls (hold to move).
- Title screen: switch theme (**Workshop Specs** ↔ **Atlanta Wing Run**) and
  difficulty (**Chill / Normal / Spicy**).

## Why it's built this way

`vite.config.js` sets `build.assetsInlineLimit: 0` on purpose — otherwise Vite
inlines the small SVG sprites as data URIs, which Phaser's SVG loader rejects, and
the production bundle boots blank. The Playwright suite runs serialized
(`workers: 1`) and asserts on synchronous `window.__scene` state rather than
animation timing — Phaser's delta-driven clock flakes under parallel/timed
assertions. Leave both as-is.
