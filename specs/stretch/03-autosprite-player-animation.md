# Stretch Spec: AutoSprite RenderMan Player Animation

## Goal

Replace the static Pac-Man-style RenderMan SVG with the committed AutoSprite
RenderMan sprite sheets. The player should still behave exactly the same, but the
visual should read as a character with idle and directional run states.

## Non-Goals

- Do not call AutoSprite during the workshop.
- Do not change movement rules, scoring, lives, blockers, collectibles, or power
  mode.
- Do not replace blocker or collectible art.
- Do not refactor the whole scene.

## Assets

Use the committed assets:

```text
assets/autosprite/renderman-idle.png
assets/autosprite/renderman-run-up.png
assets/autosprite/renderman-run-down.png
assets/autosprite/renderman-run-left.png
assets/autosprite/renderman-run-right.png
```

The run sheets are 64x64 frames with 8 frames in one row.

## Requirements

1. Load `renderman-idle.png` as a static image texture.
2. Load the four run sheets with `this.load.spritesheet`.
3. Create looping Phaser animations for `up`, `down`, `left`, and `right`.
4. Create the player with `this.add.sprite`, not `this.add.image`.
5. Play the matching run animation while `this.player.dir` is active.
6. Show the idle texture when the player is stopped, paused, in title/ready
   states, or when `prefers-reduced-motion` is enabled.
7. Preserve the existing player halo, blink, alpha, position interpolation, and
   collision behavior.
8. Update life icons to use the idle RenderMan art.

## Edge Cases

- Rebuilding the board must not create duplicate animations.
- The player should not rotate the sprite sheet; direction should come from the
  selected animation.
- Reduced-motion users should not see a constantly running animation.
- The player should remain readable inside a 32px maze tile.

## Acceptance Criteria

- `npm run build` succeeds.
- `npm test` still passes after movement and power mode are already complete.
- Starting the game shows the AutoSprite RenderMan at the player start tile.
- Holding right, left, up, and down uses the matching directional animation.
- Releasing movement returns to the idle texture.
- Pausing and resuming does not break animation state.
- Life icons show the idle RenderMan instead of the old SVG wedge.

## Suggested Prompt

```text
Read specs/stretch/03-autosprite-player-animation.md and src/main.js.
Target only the optional visual polish stretch.

Before editing, give me a short plan to load the committed AutoSprite sheets,
create Phaser animations, replace the player image with a sprite, and select
idle/run animation from player.dir. Preserve all gameplay behavior and reduced
motion behavior.
```
