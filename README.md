# RenderMaze — Workshop Starter (Part 3 · Harness Engineering)

> **You are on `workshop-starter`.** This branch is the starting point for
> **Part 3 — Harness Engineering**. The game is *playable*: the player moves,
> power mode works, the win fires, the blockers hunt. Movement and power mode
> were the Part 1 / Part 2 gaps and they are **done** here.
>
> Looking for the Part 1 spec-driven exercise (where the player *can't* move)?
> That's `main`.

A maze runner for RenderATL University. In Part 3 you don't hand-write the
feature — you build the **harness** that makes this repo safe for an AI agent to
work in, and then you ship the feature through it.

> Built with [Phaser 3](https://phaser.io) + [Vite](https://vitejs.dev). Plain
> npm — no monorepo, no framework setup. Clone it and go.

---

## The problem, in one command

```sh
npm install && npm test
```

```text
14 passed, 2 skipped
```

**Green. Exit 0. And the feature you're here to build does not exist.**

The two skipped tests are the acceptance criteria for level progression, and they
ship as `test.fixme` — which Playwright reports as *skipped*, not *failed*. So the
only verification this repo has will cheerfully tell you everything is fine.

Now look at what else is missing. There is no `AGENTS.md` telling an agent how to
work here. Nothing that says which feature is in scope, or which files are off
limits. Nowhere to record what was tried. No command that means "this repo is
shippable." Point a capable agent at this repo and it will wander — not because
it's a bad model, but because the repo tells it nothing.

**That's what you're fixing today. Not the game — the repo.**

---

## The exercise: build the harness

Five files. Five subsystems. You add all of them:

| Subsystem | File | What it has to do |
|---|---|---|
| **Instructions** | `AGENTS.md` | Repo map, how to run it, and the scope boundary |
| **Scope** | `feature_list.json` | Exactly ONE active feature, with acceptance criteria |
| **State** | `PROGRESS.md` | Evidence — command, result, files changed, remaining risk |
| **Lifecycle** | `init.sh` | Assert the baseline *before* anything is edited |
| **Verification** | `npm run check` | ONE command that says whether the repo is shippable |

Then you run exactly one feature through it.

**Active feature: level progression.** Clearing the board should advance to the
next level instead of ending the run — preserving score and lives, restoring the
collectibles, ramping blocker speed — **until the final level, which still wins.**

There's no `TODO(attendee)` recipe for it in `src/main.js`, on purpose. Its
acceptance criteria are the two `test.fixme` tests in
[`tests/gameplay.spec.js`](./tests/gameplay.spec.js). Read them.

**Scope boundary:** the win/level path only. Do not touch movement (`press`,
`movePlayer`), loss (`checkCollisions`), or blocker AI (`chooseDir`).

---

## The loop

1. **Install the harness** — write the five files above.
2. **Wire the gate.** There's no `npm run check` in `package.json` yet. Add one,
   so there's a single command that proves the repo is shippable. (`npm test`
   only runs the suite; a gate should also prove the thing still builds.)
3. **Run your `init.sh`** and assert the baseline: 14 passed, 2 skipped. If your
   lifecycle step can't tell that apart from a broken repo, it isn't done.
4. **Flip one `test.fixme(` → `test(`** and run the gate. **Watch it go red.** A
   test you never saw fail is not a test.
5. **Give your agent the harness** — not a paragraph of chat — and ask for a
   short plan for that one feature. Review the plan before any code is written.
6. **Implement** in `src/main.js`, inside the scope boundary.
7. **Run the gate** until it's green **with 0 skipped**.
8. **Record the evidence** in `PROGRESS.md`: the command, the result, the skip
   count, the remaining risk.

The finished state — harness installed, gate wired, feature shipped — is on the
**`workshop-solution`** branch. Diff against it when you're stuck.

---

## Run it

```sh
npm install
npm run dev        # http://127.0.0.1:5173 — play the game
```

```sh
npm test           # the acceptance suite — the only gate that exists today
npm run build      # production bundle in bundle/
```

On a fresh clone, `npm test` prints **14 passed, 2 skipped** and exits **0**.

**Green with tests skipped is the starting line. Done is green at 0 skipped.**
Building something that can tell the difference is most of Part 3.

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
