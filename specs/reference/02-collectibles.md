# Reference — Collectibles & Win Condition — already implemented

> Worked example: this behavior already works in the skeleton. Read it to see a
> complete spec→code; you don't implement it.

**Methods:** `collect(row, col)` (regular branch) + the win trigger in `update()`
**Tests:** "collecting a regular wing…", "clearing all collectibles wins the game"

> This spec covers the **regular** collectible and the **win** condition. The
> power-up (`o`) branch of `collect` is the stretch gap — see
> [`../02-power-mode.md`](../02-power-mode.md).

---

## 1. Regular pickup — `collect(row, col)`, tile `'.'`

`collect` is called by `movePlayer` every time the player lands on a tile. When
the tile is a regular collectible (`'.'`):

1. Score it: `this.score += 10;`
2. Decrement the remaining count: `this.left -= 1;`
3. Clear the tile so it can't be re-collected: `this.tiles[row][col] = " ";`
4. Remove its sprite with a little "eat" pop:
   ```js
   const entry = this.collectibles.get(row + "," + col);
   const prof = THEMES[this.theme];
   if(entry){
     this.popCollect(this.cx(col), this.cy(row), entry.tex, entry.w, entry.h, prof.dot);
     entry.sprite.destroy();
     this.collectibles.delete(row + "," + col);
   }
   ```

`this.cx(col)`/`this.cy(row)` give the tile's pixel center; `popCollect` and the
`collectibles` map are already wired up. The score HUD tweens on its own.

**Acceptance — "collecting a regular wing awards +10 and decrements the count":**
calling `collect(1, 2)` (a `.` tile) raises `score` by 10, lowers `left` by 1,
and sets `tiles[1][2]` to `" "`.

---

## 2. Win condition — the trigger in `update()`

The round is **won the moment the last collectible is gone** (`this.left <= 0`).
Inside `update()`'s `phase === "playing"` block there's a stubbed line:

```js
// TODO(attendee): if(this.left<=0) this.endGame(true);
```

Implement it: when `this.left <= 0`, call `this.endGame(true)`. `endGame` already
flips `phase` to `"won"`, saves the best score, fires the confetti, and shows the
win overlay — you only add the trigger.

> Only regular collectibles count toward `left` (power-ups don't decrement it),
> which is why grabbing every `.` is what wins.

**Acceptance — "clearing all collectibles wins the game":** with `left` forced to
0, one `update(...)` tick moves `phase` to `"won"`.

Un-skip both tests once they pass.
