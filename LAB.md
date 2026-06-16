# Lab — Spec-Driven Development

> RenderATL University · *From Vibe Coding to AI Engineering — Part 1.*
> ~40 minutes, hands-on, two parts:
>
> **Part A** — run the spec-driven loop on **RenderMaze** to feel the mechanics.
> **Part B** — write a spec **+** implementation plan for **your own** feature, and
> walk out with it.
>
> The loop, both times: **Spec → Plan (review it!) → Build → Verify.**

You don't need to know Phaser. See [`README.md`](./README.md) for the project tour
and [`docs/STUBS.md`](./docs/STUBS.md) for what's stubbed.

---

# Part A — Run the loop on RenderMaze (~15 min)

A fast guided rep so the loop is muscle memory before you do it on your own work.

## A0 · Boot it (5 min)

```sh
git clone https://github.com/Render-Atlanta/render-maze-skeleton
cd render-maze-skeleton
npm install
npm run dev      # open the printed URL — play with the title screen / themes / D-pad
```

Everything runs — themes, the HUD, and the **blockers prowl and hunt** — but
**RenderPac-Man won't move**: he's a sitting duck. Wiring his controls is what you
build. In another terminal:

```sh
npm test
```

**10 passed, 4 skipped.** The game already works except player movement; the 4
skipped are your gaps (movement, then power mode).

> ✅ You can play the title screen, watch the blockers hunt, and `npm test` shows
> 10 passed / 4 skipped.

## A1 · Ground the agent — `/init` (2 min)

Generate your tool's project-context file so the agent knows how this repo works.

| Tool | Creates |
|---|---|
| **Claude Code** | `/init` → `CLAUDE.md` (also reads `AGENTS.md`) |
| **OpenAI Codex** | `AGENTS.md` |
| **Cursor** | `.cursor/rules/*.mdc` |
| **GitHub Copilot** | `.github/copilot-instructions.md` |
| **Gemini CLI** | `/init` → `GEMINI.md` |
| **Windsurf** | `.windsurf/rules/` |

Open the result — notice it captured the run/test commands and gotchas. That
context is what keeps the agent from "fixing" things that aren't broken.

> ✅ You have a context file and skimmed it.

## A2 · Spec → Plan → Build → Green (8 min)

Open [`specs/01-player-movement.md`](./specs/01-player-movement.md)
and read it. Then enter **plan mode** (Claude Code/Cursor: **Shift+Tab** · Aider:
`/architect` · others: ask for a plan first) and prompt:

```text
Read specs/01-player-movement.md and the stubbed methods it names in src/main.js
(press, movePlayer). canMove is already provided — use it, don't rewrite it.
Produce a short plan for JUST this spec. Don't write code yet. List the acceptance
tests in tests/gameplay.spec.js it makes pass.
```

**Review the plan — don't rubber-stamp it.** Only `press` + `movePlayer`? Right
tests? Does "held-to-move" match the spec? Did it avoid rewriting the provided
`canMove`? Push back, then approve.

Let it implement. Turn the tests on — in
[`tests/gameplay.spec.js`](./tests/gameplay.spec.js) change `test.fixme(` to `test(`
for the two movement tests — and run `npm test`. Drive to **12 passed**, then play
it (`npm run dev`) and outrun the blockers. Red? Hand the failing assertion back to
the agent and iterate.

> ✅ The movement tests are green and the player moves. You just ran the loop.

---

# Part B — Your own spec + plan (~22 min) — the deliverable

Now do it for real. You leave with a completed spec **and** plan for a feature you
actually want to build.

## B1 · Write the spec (~12 min)

Copy the template and fill it for **one small, real feature** (work or side project):

```sh
cp spec-template.md my-feature-spec.md
```

[`spec-template.md`](./spec-template.md) walks you through the five sections the
event is all about:

1. **Goal** — the outcome in 1–3 sentences.
2. **Non-Goals** — your scope fence.
3. **Requirements** — the concrete, testable musts.
4. **Edge cases** — the tricky inputs that become bugs if unsaid (empty data,
   first/last item, duplicates, failures). *This is where you stop bugs before
   they exist.*
5. **Acceptance criteria** — how you'll prove it's done.

Keep it to one thin slice. Use the RenderMaze specs as your model of the right size.

> ✅ Sections 1–5 are filled for a real feature.

## B2 · Generate + review the plan (~8 min)

Hand the spec to your agent **in plan mode** to fill section 6:

```text
Read sections 1–5 of my-feature-spec.md. In plan mode, produce a short
implementation plan in section 6: files/components to change, ordered steps, and
how each requirement and edge case is satisfied and tested. Don't write code yet.
Flag anything ambiguous or missing in the spec before you plan.
```

**Review it like you reviewed Part A's plan:** does it cover every requirement and
edge case? Does it say *where* each change goes? Did it flag gaps in your spec? Push
back and re-plan until it's right — that review is the heart of SDD.

> ✅ You're holding `my-feature-spec.md` with a reviewed plan in section 6. That's
> your deliverable.

---

## Debrief + take-homes (~3 min)

You ran the loop twice — on RenderMaze and on your own feature. In a real repo the
last step is **ship** (`/ship-it`: review → PR → green CI → merge, behind two gates).

**You leave with:** the cloned skeleton, your filled `my-feature-spec.md` + plan,
and the loop itself. **Stretch:** back in RenderMaze, do `specs/02-power-mode.md`
(the lemon-pepper-wet-wing — eat the blockers); all 14 green = the game is complete.

## If you get stuck

- Finished reference: `Render-Atlanta/renderatl-demos` →
  `workshops/render-maze-phaser/src/main.js`. Method names and the maze match —
  diff against it.
- `docs/STUBS.md` maps every stub → its spec → its test.
- Tests are deterministic (`window.__scene`, `workers: 1`) — a red test is a real
  signal, not flake.
