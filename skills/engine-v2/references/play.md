# Build, play and inspect

`chromatic_rom_build {}` links the game and checks cartridge, ROM banks and work RAM. Edit one small module at a time. In a running worker, unchanged C units can be reused. A new worker starts cold. Read the first failing file and line. A failed compile leaves the previous successful ROM in place. Fix the error and build again before playing.

Choose evidence to match the request. All C projects can use `play-routes.json`, including bare ones. Observe a system without input using `{"observe":[{"inputs":"-:120","expect":{"variables":{"bloom":1}}}]}` with an actual observable global. Compare different timings, paths and long idle stretches. Check exclusions and recovery only as appropriate to this experience. A cycle, lasting change or deliberate absence of input can itself be the requested outcome. A recorded check is evidence for what it shows. Reserve F1 for the agreed continuous traversal or ending.

For a new input, use `{"quickCheck":{"button":"right","variable":"x"}}` on the build. Optional `hold` is 1–8 frames, `within` is 1–60 and must cover the hold. With `expected`, a result also reachable by waiting is inconclusive. The returned image shows a replay of the tap on the isolated copy. The numeric comparison reports the first response. The image can be a frame later.

## Checks in a game script

Before `g.write()`, add any of these using your own controls and fixed globals.

```python
g.check("turn","b:2 -:3",face=1,screen=True)
g.goal("open",["right:12","a:2 -:4","left:8"],{"gate":1},depth=8)
g.route("finish",("right:24 a:3 -:6",{"gate":1}),("right:60 -:8",{"won":1}))
```

* `g.play("right:6")` previews state in Python from reset. One simulated tick per input frame, no rendering, stalls or native C. Immediate starts advance during emulator boot and scene loads can take extra frames. Prefer a lasting observation over an exact age. Preview cannot predict your custom clock. Print just the fields you need. Real frames can land partway through a tick or scene load. Hold taps for a few frames and release between presses. Leave time for scene loads. Use one direction per axis.
* A fixed check or route never changes its inputs. A goal tries a previously successful sequence again, then a suggested path from the preview. If needed, it searches on copies of the new ROM with the supplied moves (1–12 choices, depth 1–32). A bounded search can miss a possible path. Try shorter moves around the first obstacle. Native and detached games skip the preview. To reach a menu or later room before searching, pass `setup="start:5 -:60"`. Both the trial and the recording replay those inputs from boot.
* Only real input playback from a fresh boot can pass. The first broken step returns the frame, expected and observed state, and screenshot. Add `screen=True` for the last picture on success. Use `detail:"full"` on the build for the exact passing steps. Checks share the four-route, 14,400-frame allowance below. Each goal reserves 3,600 frames plus setup. Use up to 1,500 characters per input string.
* `chromatic_emulator_step {"savedRoute":"open"}` plays that build's passing inputs from the current frame. For an ending, build with an end-to-end route. Run `chromatic_emulator_run {"romPath":"<returned path>","verify":"finish"}`. This replaces the live session, starts a new recording, plays the passing game check from boot on the same ROM, stops the recording and returns `finishRun` plus step values and action indices on success. Check the result. Use that session only if it actually covers the ending. Bind plan checks separately where required. A new worker needs a new build. Manual play and longer recordings still work.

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

For path search in a C game, add a goal alongside the fixed routes. For example, `"dock":{"moves":["left:4","right:4","up+a:2 -:2"],"expect":{"x":48},"depth":12}`. Give 1–12 alternative sequences and 1–8 fixed globals. Depth defaults to 12. Optional `setup` gives input before searching. Each goal reserves 3,600 frames plus setup. If the goal passes, `savedRoute` and `verify` can use the found inputs.

Build again. Each named route boots the new ROM on its own copy. To record an ending in a hand-written C game, end the route with `expect.variables` and pass its name as `verify` with the returned `romPath`. Changing the steps or checks requires another build. For a long run, put a checkpoint at each delivery or encounter. Split longer inputs between steps without inserting a release. Keep a short smoke test while editing and verify the requested experience before delivery. Read `routeChecks.results` alongside `success`. A good build can still have a failing route. Only a reached condition or a verified expectation can earn `passed`. A run with input alone says `played`. A miss stops at that step and reports what the game showed. Any source references point to uses of the variable in the compiler listing.

* Up to four routes and 14,400 frames in the 32 KiB file. Each route takes up to eight steps. Each step takes up to 64 inputs and 3,600 frames. `a:2 -:6 right+b:20` taps A, releases everything, then holds Right and B. Include a release before repeating a tap.
* `until` waits for `equals`, `notEquals`, `below`, `above` or `changes:true`. Use one comparison. `expect.variables` checks up to eight values at the step's end. The final `inspect` reads up to eight more.
* `screens` gives up to two zero-based step indices. Omit it for the last step. An empty list skips successful pictures. A failure keeps its own picture. Image numbers in the report start at 1. An array of steps alone also works.
* Give state you need to check a global C name in fixed work RAM. Use `hp`, `hero.x` or `actors[2].state`. V2 reads 8-bit and 16-bit integers with the compiler's signedness. For unsigned comparisons above 32767, include `:u16`. Pointers, statics and banked addresses are unsuitable. Wrong indices, types and stale builds are errors.
* `sprites.overFrames` counts frames above ten pieces per line. `lostPieces` counts pieces with every on-screen opaque row outside the first ten, once per piece per frame. The examples give the first frame and position for up to five patterns. A pose name means the bytes match one generated pose. Check the frame in play. This samples memory at frame end and cannot prove what reached the display. Draw the player and hazards first, then trim overlapping layers, shadows and sparks. Replay and check what moved out of view. A partial sample gives lower bounds.
* Compiler warnings flag specific instruction patterns. Test a widened shift with 200 and try multiplying by 2. For a lost parameter, choose the value once with a conditional expression. If a shifted field fails to clear, copy the byte, shift the copy and check both values. Test again on the built ROM.

## Live play and delivery

Boot the returned ROM with `chromatic_emulator_run` and `recording:{}`. Use `chromatic_emulator_step {"savedRoute":"pickup"}` to play the inputs from the current position. For a live state sample use `{"buttons":[],"frames":1,"debug":{"variableNames":["hero.x","hp"]}}`. This advances one frame. `chromatic_emulator_inspect` reads a plain global with `view:"memory"`, `symbol` and a byte `length` while paused.

The build trials never advance a live recording and never count as delivery evidence. Follow the active plan. Check the actual final ROM with idle time or ordinary buttons, attach recorded checks to the agreed outcomes, and verify entry, recovery, progression, ending and restart as applicable. If a build changes, repeat the affected checks. See hermretro:rom-debugging and hermretro:game-delivery.
