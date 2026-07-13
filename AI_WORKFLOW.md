# Render Maze AI Workflow

> ⚠️ **Superseded on `workshop-starter`.** This is the **Part 2 (Loop Engineering)**
> workflow — a loop that lives in a doc and depends on you remembering to follow it.
>
> Part 3's job is to replace it with a loop that lives in the **repo**: `AGENTS.md`,
> `feature_list.json`, `PROGRESS.md`, `init.sh`, and one `npm run check` gate. None of
> those exist here yet — building them is today's exercise. Read this as the thing
> you're about to make executable. See [`README.md`](./README.md).

## Goal

Implement one gameplay behavior at a time using tests, stubs, and evidence.

## Loop

1. Pick exactly one skipped behavior.
2. Read `docs/STUBS.md`.
3. Read the matching tests in `tests/gameplay.spec.js`.
4. Read the matching stub in `src/main.js`.
5. Read only the spec/context needed for that behavior.
6. Write or confirm short acceptance notes from the tests.
7. Ask for a short maker plan before code changes.
8. Implement only the chosen behavior.
9. Unskip only the matching tests.
10. Run `npm test`.
11. Ask for a checker review against the test evidence.
12. Record the command, result, changed files, and remaining risk in `WORKSHOP_PROGRESS.md`.
13. Stop if tests fail and record the failure before changing more code.

## Rules

- No unrelated refactors.
- No broad rewrites.
- No unskipping tests for behavior we did not implement.
- No "done" claim without command output.
- The movement fix is proof; this workflow file is the reusable artifact.
