# Spec 02 — The Lemon-Pepper-Wet-Wing / "Turnt Up" Power Mode

> **Stretch goal (Gap 2).** Finished Part A early? The power-up is the wet wing
> (Atlanta theme) / the Approved Spec (Workshop theme). Grabbing it flips the
> blockers from hunters to prey for a few seconds and lets you eat them for a
> escalating combo. Implement it carefully — it touches two methods.

**Methods:** the power branch of `collect(row, col)` (tile `'o'`) and the powered
branch of `checkCollisions(time)` in `src/main.js`.
**Tests:** "power pellet awards +50 and activates power mode", "eating a blocker
during power mode awards a combo and respawns it" in `tests/gameplay.spec.js`.

The depleting timer bar, the "Turnt Up / Approved" HUD label, the scared-teal
blocker tokens, the gold power border, and the end-of-power blink are **already
implemented** in `updateHud` and `syncSprites` — they react automatically to
`this.powerUntil`. You implement the *rules*; the *visuals* follow.

---

## Part A — Activate power mode (`collect`, tile `'o'`)

When the collected tile is a power-up (`'o'`):

1. Score it: `this.score += 50;`
2. Clear the tile: `this.tiles[row][col] = " ";` (note: do **not** touch
   `this.left` — power-ups don't count toward the win).
3. Big "eat" pop + remove sprite *and* its halo:
   ```js
   const entry = this.collectibles.get(row + "," + col);
   const prof = THEMES[this.theme];
   if(entry){
     this.popCollect(this.cx(col), this.cy(row), entry.tex, entry.w, entry.h, prof.dot, true);
     entry.sprite.destroy();
     entry.halo && entry.halo.destroy();
     this.collectibles.delete(row + "," + col);
   }
   ```
4. **Start power mode:**
   ```js
   this.powerUntil = this.time.now + POWER_MS;   // POWER_MS = 6500
   this.eatChain = 0;                             // reset the combo counter
   ```
5. Juice: `this.floatText(this.cx(col), this.cy(row), "+50", "#df9718");` and, if
   `!reduced`, `this.cameras.main.flash(150, 223, 151, 24);`

**"Powered" is defined everywhere as `this.powerUntil > this.time.now`.** Once
`powerUntil` is set, the HUD timer, the gold border, and the teal blocker tokens
turn on by themselves.

**Acceptance — "power pellet awards +50 and activates power mode":** `collect(1, 17)`
(an `o` tile) raises `score` by 50 and makes `powerUntil > time` true.

---

## Part B — Eat blockers for a combo (`checkCollisions`, powered branch)

`checkCollisions` already computes which blocker the player is overlapping. In
the `if(powered){ ... }` branch, **eat** that blocker:

1. Advance the combo, capped at 4: `this.eatChain = Math.min(this.eatChain + 1, 4);`
2. Score a doubling value — **100 → 200 → 400 → 800**:
   ```js
   const val = 100 * Math.pow(2, this.eatChain - 1);
   this.score += val;
   ```
3. Send the blocker home so it respawns after a delay:
   ```js
   e.eatenUntil = time + ENEMY_RESPAWN_MS;        // ENEMY_RESPAWN_MS = 3000
   e.row = e.spawnRow; e.col = e.spawnCol; e.p = 0; e.dir = { row: 0, col: 1 };
   ```
4. Juice: `this.floatText(this.ex(e), py, "+" + val, "#ff88df");` and, if
   `!reduced`, a camera shake + a pop on the player:
   ```js
   this.cameras.main.shake(160, 0.006);
   this.popCollect(px, py, "player", 26, 26, 0xff88df, true);
   ```

(`px`/`py` and `e` are already in scope in that branch.) An eaten blocker is
hidden until `eatenUntil`, then `update()` respawns it for you.

**Acceptance — "eating a blocker during power mode…":** with `powerUntil` in the
future and a blocker on the player's tile, `checkCollisions(now)` adds **100**
(first eat) to the score and sets that blocker's `eatenUntil` into the future.

---

## How power mode changes the blockers

You don't write this — `chooseDir` (already implemented; see
`reference/04-blockers-and-loss.md`) checks `powered` and makes blockers **flee**
(maximize distance) instead of chase, and `syncSprites` renders them scared-teal
with an end-of-power blink. The three pieces — activate (here), flee (provided),
eat (here) — together make the wet wing feel like a real power-up.

Un-skip both tests in this spec once they pass.
