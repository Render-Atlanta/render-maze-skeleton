# Reference — Wall Blocking (`canMove`) — already implemented

> This behavior ships working in the skeleton (the blockers rely on it to roam).
> It's here as a worked example of a complete spec→code. You **use** `canMove`
> when you write the player-movement spec; you don't reimplement it.

Return whether the tile one step in direction `d` from `(row, col)` is walkable.

- The target tile is `this.tiles[row + d.row][col + d.col]`.
- A tile is walkable unless it is a wall `#` or out of bounds.
- `' '`, `'.'`, and `'o'` are all walkable. The maze border is solid wall.

```js
canMove(row, col, d){
  const t = this.tiles[row + d.row] && this.tiles[row + d.row][col + d.col];
  return t !== undefined && t !== "#";
}
```

**Acceptance (test "walls block movement"):** from start `(1, 1)`, moving up
(`{row:-1,col:0}`) returns `false` (row 0 is all `#`).
