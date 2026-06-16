# Spec 01 — Player Movement (the workshop's main feature)

> **This is the one gap you implement in Part A.** The whole game is alive — the
> maze renders, wings collect, the win fires, and the blockers roam and hunt you.
> The only dead thing is RenderPac-Man: the arrow keys aren't wired, so he's a
> sitting duck. Bring him to life.

**Methods:** `press(name)` and `movePlayer(dt)` in `src/main.js`.
**Tests:** "held-to-move…", "instant reverse…" in `tests/gameplay.spec.js`.
**Provided for you:** `canMove(row, col, d)` already works — the blockers rely on
it to roam, so you *use* it (you don't write a wall-checker). It returns whether
the tile one step in direction `d` is walkable (not a `#` wall, not out of bounds).

---

## The signature feel: held-to-move

The player moves **only while a direction is held** — no queued turns, no
coasting. `name` is `"up" | "down" | "left" | "right"`; `DIRS[name]` is its
`{row, col}` vector. Speed is `6.7` tiles/second; `pl.p` is progress (0→1) across
the current tile.

### `press(name)` — react to a key / D-pad press

Only act while `this.phase === "playing"`.

1. **Instant reverse** — if `d` is the exact opposite of the player's current
   `pl.dir`, flip in place: step into the tile being left, swap direction, invert
   progress:
   ```js
   if(pl.dir && d.row === -pl.dir.row && d.col === -pl.dir.col){
     pl.row += pl.dir.row; pl.col += pl.dir.col; pl.dir = d; pl.p = 1 - pl.p;
   }
   ```
2. **Record the held direction:** `this.heldDir = d;`
3. **Start from idle** — if not moving and `d` is open, begin:
   ```js
   if(!pl.dir && this.canMove(pl.row, pl.col, d)) pl.dir = d;
   ```

### `movePlayer(dt)` — advance each frame

1. If the player has no `dir`: if `heldDir` is open, adopt it; else zero `pl.p`
   and return (standing still).
2. Add `speed * dt` to `pl.p`. While `pl.p >= 1` (guard the loop to ~4 iters):
   - subtract 1, step to the next tile (`pl.row/col += pl.dir`),
   - `this.collect(pl.row, pl.col)`,
   - **keep going only while still held AND open**, else clear `pl.dir`, zero
     `pl.p`, and stop (no drift):
     ```js
     if(this.heldDir && this.canMove(pl.row, pl.col, this.heldDir)) pl.dir = this.heldDir;
     else { pl.dir = null; pl.p = 0; break; }
     ```

---

## Acceptance

- **"held-to-move…":** while held, one `movePlayer(0.2)` advances exactly one
  column; after clearing `heldDir`, the next `movePlayer` finishes the current
  tile then stops (`pl.dir === null`); further calls don't move it (no drift).
- **"instant reverse…":** pressing the opposite direction sets `pl.dir` to the
  reversed vector and updates `heldDir`.

Flip both `test.fixme(`→`test(` once they pass — then play it (`npm run dev`) and
survive the blockers. **Stretch:** `specs/02-power-mode.md` lets you eat them back.

> The on-screen D-pad already calls `press` via `holdDir`/`releaseDir`, so touch
> works for free once movement does.
