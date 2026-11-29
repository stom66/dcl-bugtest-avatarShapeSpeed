# bugTest: AvatarShape speed

A minimal Decentraland SDK7 scene that shows an `AvatarShape` not keeping pace with its jog and run animations.

https://github.com/user-attachments/assets/1c424e6e-4e0b-4ead-9678-ba27072e5368

## The bug

When an `AvatarShape` is moved by writing its `Transform` position, it does not move fast enough to keep up with the jog or run animation. The avatar's feet and body fall behind the speed the animation implies, so it looks like it is sliding or lagging.

This is the behavior the scene is built to show. It has not been confirmed in-world yet.

## What the scene shows

- A single default `AvatarShape` (no wearables, no emotes, yellow skin) with a default 1 m cube on the same entity.
- A 1 m grid floor, with thicker lines every 2 m, so distance is easy to read.
- The avatar runs side to side along the x axis, from x = 16 to x = 48, centered on the scene at z = 32.
- A panel at the bottom of the screen with two parts:
  - **Player** (left): the player's current locomotion state, Idle, Walk, Jog or Run, from the keys held.
  - **Speed** (right): the speed the runner is set to, with buttons for Walk (1.5 m/s), Jog (8 m/s), Run (10 m/s) and Run x2 (20 m/s).

## Controls

| Input | Effect |
| --- | --- |
| Walk button | Runner speed 1.5 m/s |
| Jog button | Runner speed 8 m/s |
| Run button | Runner speed 10 m/s |
| Run x2 button | Runner speed 20 m/s |
| Move keys (W/A/S/D) | Player locomotion readout changes |
| Ctrl | Walk state (player readout only) |
| Shift | Run state (player readout only) |

The runner's speed is independent of the player's keys. The Player panel only reports what the player is pressing.

## How to reproduce

1. Start the scene with `npm run start` and open the preview.
2. Click **Jog**. Watch the avatar at the speed shown in the readout.
3. Click **Run**, then **Run x2**.
4. For each speed, compare the avatar's gait against the speed it is moving at, and against the grid. Note any sliding, lagging, or a gait that looks too fast or too slow for the distance covered.

## Where the code is

- `src/runner.ts`: spawns the avatar and cube, and moves them each frame at the current speed.
- `src/floor.ts`: draws the grid.
- `src/ui.tsx`: lays out the two panels.
- `src/speedPanel.tsx`: the speed readout and buttons.
- `src/locomotionPanel.tsx`: the Player readout.
- `src/index.ts`: scene entry point.

## Running it

```
npm install
npm run start
```

`npm run build` type-checks and bundles the scene. `npm run deploy` publishes it.

## Reference

- [NPC Avatars](https://docs.decentraland.org/creator/scenes-sdk7/interactivity/avatars/npc-avatars): moving an `AvatarShape` by changing its `Transform` position.
- [Locomotion Settings and Restrictions](https://docs.decentraland.org/creator/scenes-sdk7/interactivity/avatars/locomotion): the player's default walk, jog and run speeds.
