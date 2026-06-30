# Exercise: Build Your Own Loop-Engineering Skill

Don't implement movement by hand. Build a reusable Claude skill that *runs the
loop for you* — then point it at player movement and let it reach green.

**The skill is the product. The passing tests are the proof.**

## Step 1 — generate the skill

Open Claude in this repo and say:

> Read `docs/EXERCISE-build-your-loop-skill.md` and create a skill at
> `.claude/skills/loop-engineering/SKILL.md` that implements exactly the loop it
> describes.

## Step 2 — run it on movement

> Use the loop-engineering skill to implement player movement.

Expected end state: the two movement tests unskipped and `npm test` at **12
passing**, with evidence recorded in `WORKSHOP_PROGRESS.md`.

---

## The skill must do this

### Gate first — the four-condition test

Before writing any code, the skill checks the target is worth a loop. It refuses
(or clearly warns) unless **all four** hold:

1. **Repeats** — the same kind of task will recur, not a one-off.
2. **Verifiable done** — there is a concrete pass/fail check. Here: the skipped
   acceptance tests.
3. **Affordable** — scope is small enough to iterate without runaway cost.
4. **Tooled** — the loop has what it needs to *do* the work and to *check* it.
   Here: the editor plus `npm test`.

If any condition fails, the skill stops and says which one and why.

### Then the four building blocks

1. **Trigger** — invoked with one target behavior (e.g. "player movement").
2. **Context + maker** — read `docs/STUBS.md`, the matching tests in
   `tests/gameplay.spec.js`, and only the matching stub in `src/main.js`; write
   short acceptance notes; implement only that stub.
3. **Goal + verify** — unskip only the matching tests; run `npm test`; read the
   output.
4. **Output + memory** — record the command, result, files changed, and
   remaining risk in `WORKSHOP_PROGRESS.md`.

> **The stub comments are your spec — read them.** The `TODO(attendee)` comments
> in `src/main.js` describe the exact behavior to implement (the reverse-in-place
> rule, the ~6.7 tiles/sec speed, stop-on-release). The skill provides the
> *process*; the stub comments and tests provide the *spec*.

> **"Unskip" = `test.fixme(` -> `test(`.** The acceptance tests are marked
> `test.fixme(...)` (Playwright reports them as "skipped"). To unskip one, change
> `test.fixme(` to `test(` for that test only — searching for `test.skip` finds
> nothing.

### The loop — with a stop cap

- If tests fail: read the failing output, make one focused fix, re-run `npm test`.
- Repeat **until green, or 3 attempts** — whichever comes first.
- If still red after 3 attempts: **STOP**, record the failure, and do not keep
  changing code. Never claim done without green output.

### Scope guards

- Touch only the targeted behavior's stub. No unrelated refactors.
- Unskip only the matching tests. Never unskip tests you did not implement.

---

## Done when

- `.claude/skills/loop-engineering/SKILL.md` exists and reads like a reusable loop.
- `npm test` shows **12 passing, 2 skipped**.
- `WORKSHOP_PROGRESS.md` holds the evidence.
- You can re-run the same skill on the next gap (power mode) and it feels smaller.
