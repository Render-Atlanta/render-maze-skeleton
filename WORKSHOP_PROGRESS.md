# Workshop Progress

> ⚠️ **Superseded on `workshop-starter`.** This is the **Part 2** progress log, and the
> behavior it tracks (player movement) is already implemented on this branch.
>
> In Part 3 you write the harness's own state file, `PROGRESS.md` — this one is a decent
> model of the shape (command, result, files changed, remaining risk), so read it before
> you do. Kept only for that.

## Active Behavior

Player movement: held-to-move plus instant reverse. **(Done on this branch.)**

## Acceptance Notes

- Holding a movement key advances the player tile by tile.
- Releasing the key lets the player finish the current tile and then stop.
- Pressing the opposite direction while moving reverses in place.
- Movement does not change power mode, blockers, scoring, themes, or unrelated shell behavior.

## Files Changed

- src/main.js
- tests/gameplay.spec.js

## Evidence

Command:

```sh
npm test
```

Result:

```text
[paste result]
```

## Remaining Risk

- [ ] Play the game manually after tests pass.
- [ ] Keep power mode as stretch only.
- [ ] Record any failing output before another implementation pass.

## Next Candidate

Power mode stretch: `collect()` `o` branch plus powered `checkCollisions()`.
