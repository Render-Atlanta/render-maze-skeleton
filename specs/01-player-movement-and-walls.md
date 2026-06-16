# Spec 01 — Player Movement & Wall Blocking

**Methods:** `canMove(row, col, d)`, `press(name)`, `movePlayer(dt)` in `src/main.js`
**Tests:** "walls block movement", "held-to-move…", "instant reverse…" in `tests/gameplay.spec.js`

---

## 1. Wall blocking — `canMove(row, col, d)`

Return whether the tile one step in direction `d` from `(row, col)` is walkable.

- The target tile is `this.tiles[row + d.row][col + d.col]`.
- A tile is **walkable** unless it is a wall `#` or out of bounds.
- `' '`, `'.'`, and `'o'` are all walkable. The maze border is solid wall.

```js
canMove(row, col, d){
  const t = this.tiles[row + d.row] && this.tiles[row + d.row][col + d.col];
  return t !== undefined && t !== "#";
}
```

**Acceptance:** from the player's start `(1, 1)`, moving up (`{row:-1,col:0}`)
returns `false` (row 0 is all `#`). Un-skip **"walls block movement"**.

---

## 2. Held-to-move — `movePlayer(dt)` + `press(name)`

This is the game's signature feel: **the player moves only while a direction is
held.** No queued turns, no coasting.

### `press(name)` — react to a key/D-pad press

`name` is one of `"up" | "down" | "left" | "right"`; `DIRS[name]` is its vector.
Only act while `this.phase === "playing"`.

1. **Instant reverse:** if `d` is the exact opposite of the player's current
   `pl.dir`, flip in place — step into the tile being left, swap direction, and
   invert progress:
   ```js
   if(pl.dir && d.row === -pl.dir.row && d.col === -pl.dir.col){
     pl.row += pl.dir.row; pl.col += pl.dir.col; pl.dir = d; pl.p = 1 - pl.p;
   }
   ```
2. **Record the held direction:** `this.heldDir = d;`
3. **Start from idle:** if the player isn't moving and `d` is open, begin:
   ```js
   if(!pl.dir && this.canMove(pl.row, pl.col, d)) pl.dir = d;
   ```

### `movePlayer(dt)` — advance each frame

Speed is `6.7` tiles/second; `pl.p` is progress (0→1) across the current tile.

1. If the player has no `dir`: if `heldDir` is open, adopt it; else zero `pl.p`
   and return (standing still).
2. Add `speed * dt` to `pl.p`. While `pl.p >= 1` (guard the loop to ~4 iters):
   - subtract 1, step to the next tile (`pl.row/col += pl.dir`),
   - `this.collect(pl.row, pl.col)`,
   - **keep going only while still held AND open**, else clear `pl.dir`, zero
     `pl.p`, and stop:
     ```js
     if(this.heldDir && this.canMove(pl.row, pl.col, this.heldDir)) pl.dir = this.heldDir;
     else { pl.dir = null; pl.p = 0; break; }
     ```

**Acceptance:**
- **"held-to-move…":** while held, one `movePlayer(0.2)` advances exactly one
  column; after clearing `heldDir`, the next `movePlayer` finishes the current
  tile then stops (`pl.dir === null`); further calls don't move it (no drift).
- **"instant reverse…":** pressing the opposite direction sets `pl.dir` to the
  reversed vector and updates `heldDir`.

Un-skip both once they pass.

> Tip: the on-screen D-pad already calls `press` via `holdDir`/`releaseDir`, so
> touch works for free once movement does.
