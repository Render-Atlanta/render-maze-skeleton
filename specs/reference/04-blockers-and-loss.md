# Reference — Blockers (Enemy AI) & Loss Condition — already implemented

> Worked example: the blocker AI and lose-on-contact already work in the skeleton
> (it's what makes RenderMan a sitting duck until you wire movement). Read it to
> see a complete spec→code; you don't implement it.


**Methods:** `chooseDir(e)` and the non-powered branch of `checkCollisions(time)`
**Tests:** "blockers choose a valid open direction to move", "colliding with a
blocker without power loses a life; zero lives loses the game"

The movement loop (`moveEnemy`), respawn, token rendering, and the loss overlay
are already implemented. You implement how a blocker **picks a direction** and
what happens when it **catches an un-powered player**.

---

## 1. Blocker AI — `chooseDir(e)`

Return the direction the blocker `e` should head next, or `null` if it is boxed
in. An enemy carries `e.row`, `e.col`, `e.dir`, `e.strategy`
(`"chase" | "patrol" | "wander"`), and `e.seed` (for deterministic randomness).

1. **Open options:** the directions out of `(e.row, e.col)` that aren't walls:
   ```js
   const opts = [DIRS.up, DIRS.down, DIRS.left, DIRS.right]
     .filter((d) => this.canMove(e.row, e.col, d));
   if(!opts.length) return null;
   ```
2. **No U-turns** unless forced (don't reverse straight back the way it came):
   ```js
   const nonRev = opts.filter((o) => !(e.dir && o.row === -e.dir.row && o.col === -e.dir.col));
   const cand = nonRev.length ? nonRev : opts;
   ```
3. **Flee when the player is powered** — maximize Manhattan distance to the
   player (this is what makes the wet wing scary for the blockers):
   ```js
   const powered = this.powerUntil > this.time.now;
   const dist = (d) => Math.abs(e.row + d.row - this.player.row) + Math.abs(e.col + d.col - this.player.col);
   if(powered) return cand.slice().sort((a, b) => dist(b) - dist(a))[0];
   ```
4. **Otherwise, by strategy:**
   - `"patrol"` — keep going straight if you can, else any candidate:
     ```js
     if(e.strategy === "patrol"){
       const straight = cand.find((o) => e.dir && o.row === e.dir.row && o.col === e.dir.col);
       return straight || cand[0];
     }
     ```
   - `"wander"` — deterministic pseudo-random pick:
     ```js
     if(e.strategy === "wander"){
       e.seed = (e.seed * 1103515245 + 12345) & 0x7fffffff;
       return cand[e.seed % cand.length];
     }
     ```
   - `"chase"` (default) — minimize distance to the player:
     ```js
     return cand.slice().sort((a, b) => dist(a) - dist(b))[0];
     ```

**Acceptance — "blockers choose a valid open direction to move":** `chooseDir` on
a blocker in an open corridor returns a non-null direction, and `canMove` on that
direction is `true`. Difficulty (`DIFF`) already scales enemy speed in `update`.

---

## 2. Loss — `checkCollisions(time)`, non-powered branch

In the `else` (not powered) branch — the player has touched a blocker and is
vulnerable:

```js
this.lives -= 1;
if(!reduced){
  this.cameras.main.flash(220, 113, 27, 67);
  this.cameras.main.shake(260, 0.012);
}
if(this.lives <= 0){ this.endGame(false); return; }
this.respawn(); return;
```

- Losing the last life → `endGame(false)` flips `phase` to `"lost"` and shows the
  loss overlay.
- Otherwise `respawn()` sends the player and blockers back to spawn and re-runs
  the READY countdown. `return` immediately so one frame can't burn two lives.

**Acceptance — "colliding with a blocker without power loses a life…":** with
`powerUntil = 0`, `lives = 1`, and a blocker on the player's tile,
`checkCollisions(now)` drops `lives` to 0 and sets `phase` to `"lost"`.

Un-skip both tests once they pass. With this spec done, all 14 tests should be
green and the game is fully playable.
