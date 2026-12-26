# Build, play and inspect

`chromatic_rom_build {}` links the game and checks cartridge, ROM banks and work RAM. Edit one small module at a time. In a running worker, unchanged C units can be reused. A new worker starts cold. Read the first failing file and line. A failed compile leaves the previous successful ROM in place. Fix the error and build again before playing.

For a new input, use `{"quickCheck":{"button":"right","variable":"x"}}` on the build. Optional `hold` is 1–8 frames, `within` is 1–60 and must cover the hold. With `expected`, a result also reachable by waiting is inconclusive. The returned image shows a replay of the tap on the isolated copy. The numeric comparison reports the first response. The image can be a frame later.

## A saved route

Keep `play-routes.json` in the project root. Change this example to fit the game. With the original starter, this stops when the player flies past x=35 and again on the first pickup.

```json
{
  "pickup": {
    "steps": [
      {"inputs": "right:60", "until": {"variable": "x", "above": 35}},
      {"inputs": "right:60", "until": {"variable": "stars", "equals": 1},
       "expect": {"variables": {"stars": 1}}}
    ],
    "inspect": ["x", "y", "stars"],
    "screens": [0, 1]
  }
}
```

Build again. Each named route boots the new ROM on its own copy. For a long run, put a checkpoint at each delivery or encounter. Split longer inputs between steps without inserting a release. Keep a short smoke test while editing and replay the full ending before delivery. Read `routeChecks.results` alongside `success`. A good build can still have a failing route. Only a reached condition or a verified expectation can earn `passed`. A run with input alone says `played`. A miss stops at that step and reports what the game showed. Any source references point to uses of the variable in the compiler listing.

* Up to four routes and 14,400 frames in the 32 KiB file. Each route takes up to eight steps. Each step takes up to 64 inputs and 3,600 frames. `a:2 -:6 right+b:20` taps A, releases everything, then holds Right and B. Include a release before repeating a tap.
* `until` waits for `equals`, `notEquals`, `below`, `above` or `changes:true`. Use one comparison. `expect.variables` checks up to eight values at the step's end. The final `inspect` reads up to eight more.
* `screens` gives up to two zero-based step indices. Omit it for the last step. An empty list skips successful pictures. A failure keeps its own picture. Image numbers in the report start at 1. An array of steps alone also works.
* Give state you need to check a global C name in fixed work RAM. Use `hp`, `hero.x` or `actors[2].state`. V2 reads 8-bit and 16-bit integers with the compiler's signedness. For unsigned comparisons above 32767, include `:u16`. Pointers, statics and banked addresses are unsuitable. Wrong indices, types and stale builds are errors.
* `sprites.overFrames` counts frames above ten pieces per line. `lostPieces` counts pieces with every on-screen opaque row outside the first ten, once per piece per frame. The examples give the first frame and position for up to five patterns. A pose name means the bytes match one generated pose. Check the frame in play. This samples memory at frame end and cannot prove what reached the display. Draw the player and hazards first, then trim overlapping layers, shadows and sparks. Replay and check what moved out of view. A partial sample gives lower bounds.
* Compiler warnings flag specific instruction patterns. Test a widened shift with 200 and try multiplying by 2. For a lost parameter, choose the value once with a conditional expression. If a shifted field fails to clear, copy the byte, shift the copy and check both values. Test again on the built ROM.

## Live play and delivery

Boot the returned ROM with `chromatic_emulator_run` and `recording:{}`. Use `chromatic_emulator_step {"savedRoute":"pickup"}` to play the inputs from the current position. For a live state sample use `{"buttons":[],"frames":1,"debug":{"variableNames":["hero.x","hp"]}}`. This advances one frame. `chromatic_emulator_inspect` reads a plain global with `view:"memory"`, `symbol` and a byte `length` while paused.

The build trials never advance a live recording and never count as delivery evidence. Follow the active plan. Check the actual final ROM with ordinary buttons, attach recorded checks to the agreed outcomes, and verify entry, recovery, progression, ending and restart as applicable. If a build changes, repeat the affected checks. See hermretro:rom-debugging and hermretro:game-delivery.
