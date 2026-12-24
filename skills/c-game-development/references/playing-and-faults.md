# Playing the game and finding faults

A clean build is not a playtest, and a title screen is not a game. Play the exact ROM the last build made, from
power-on, the way a player would.

## One mechanic

For a fresh prototype, adapt the marker from the quick reference or use your own art.
Keep existing games intact. Test a global before investing in animation.
For example, with the marker at x=76 after boot, try
`chromatic_emulator_trials {"boot":"fresh","inputs":"right:3","read":["x"]}`.
Look for 79. Change the button or starting value to probe boundaries. Trials leave live play alone.
When all checks are bound, `boundRom` is an unverified comparison copy. Finish recording and run
`chromatic_playtest {}` before changing gameplay. A full pass saves a separate `recoveryRom`.
After a regression, `chromatic_playtest {"action":"status"}` can show changed files and previous lines.
Review the change, patch only what you need and rebuild with `replayChecks:true`.
Use either copy with `chromatic_emulator_run` only for comparison. Deliver the current build.
A replay failure can return `repair`. An early pixel difference may be harmless. To change the inputs,
finish any active recording, run the suggested replay, inspect the checkpoint and play the rest.
Rebind the affected checks on the new recording and rerun just those IDs with `checks`.

To compare one button against idle at boot, try
`chromatic_rom_build {"quickCheck":{"button":"right","variable":"x"}}`.
Use a fixed WRAM global and a button that works after 120 frames. Inspect `routeChecks.quickCheck`.
A title screen may need Start first. A value reached without input is inconclusive when using `expected`.
The check runs on a fresh copy and leaves the live session alone.

## Saved routes

For repeated checks or longer inputs, write `play-routes.json` at the game root.
For the disposable marker with global `uint8_t x = 76`, try

```json
{"move":[{"inputs":"right:3","expect":{"variables":{"x":79}}}]}
```

Use your own globals and actions. Each name holds an ordinary step route. Start with a letter,
use letters, digits, _ or - up to 32 characters. Up to four names, 32 KiB total.
Each route can have 8 steps, 64 inputs and 3600 frames total. Prefer
`"until":{"variable":"state","equals":2}` for waits that can change length.
Every successful `chromatic_rom_build {}` checks each on a separate clean boot after 120 frames.
Read `routeChecks.results` for passed, failed (zero-based step), error or played (no assertion).
A file error appears on `routeChecks` itself. Fix the game or update the inputs as appropriate.
Use `{}` in the file to disable checks. Live play and recordings stay put.

Use `chromatic_emulator_step {"savedRoute":"move","includeImages":false}` to play from the
**current** frame and continue manually. Start a new recording from boot for matching timing.
These quick checks never replace the test plan. For longer paths bind recording spans as you go
and use `replayChecks:true` when ready to end live play.

## Playing it in the emulator

One-call check after a first build, using your own global and type:

```json
{"romPath":"build/game.gbc","initialFrames":200,"tryInput":{"button":"right","variable":"x:i16"}}
```

Pass this to `chromatic_emulator_run`. A copy compares a two-frame press against neutral for 30
frames at the returned point. Override `hold`, `within` or `expected` as needed. Check `inputCheck.passed`.
The live game stays at that frame. Reusing a ROM keeps held buttons, so release them first.
A startup trial is separate from recording your final checks.

For quick steps or inside each route entry use `"inputs":"start:2 -:8 right+a:20"`.
Each set replaces held buttons. Use the list form for intermediate samples.
HermRetro checks joypad gaps on a copy across the entire executed span when matching symbols are available. Intentional pauses and custom input
can cause gaps. Check an actual effect with a tap sweep in a busy scene before changing your loop.


- `chromatic_emulator_run {"romPath": "build/game.gbc", "restart": true}` boots it as a Game Boy Color
  (`chromatic_emulator_observe {}` shows the current frame).
- `chromatic_emulator_step {"buttons": ["right", "a"], "frames": 20}` holds a set of buttons for a number of frames
  (`[]` is none held); `inputs` plays a sequence in one call: press, wait, press. Look at the frames it returns.
- `chromatic_emulator_inspect {"view": "memory", "symbol": "lit", "length": 1}` reads one of the game's variables
  by its C name, with `value` for 1 or 2 bytes (unsigned, little-endian; a signed one is read as its two's
  complement). The variable is a global outside any function and not `static` (a `static` one has no symbol), in
  work RAM: a `const`, a function or a banked symbol answers `SYMBOL_NOT_READABLE`, and so does one from `0xD000`
  on while the game has a work RAM bank other than 1 selected, and one in cartridge RAM but in the cases
  [saves](banks-and-saves.md#saves) gives. `SYMBOLS_DO_NOT_MATCH`: the emulator is running another ROM than the
  last build; run `build/game.gbc` again.
- `chromatic_emulator_inspect {"view": "oam", "visibleOnly": true}` lists the sprites: screen position, tile,
  attributes (`attributes & 0x20` is flipped), and with `includeScanlineSummary` the lines holding more than ten.
- `chromatic_emulator_audio {}` reads the sound channels ([sound](sound.md#checking-it)).

A step ends where the emulator's frame ends, which knows nothing of `vsync()`: by then the game is some way into its
next update, so a variable may already hold what that update gave it, or half of it. To read an update whole, have
the game copy what matters, when the update completes, into the one of two copies it last left alone, then set a
one-byte variable naming that copy, and read the copy it names without stepping in between.

Use [variable waits and assertions](../../rom-debugging/references/c-checks.md)
to play several steps in one call. Use `inputs` for known timing, `route` for waits or checks.
Record a route once and bind its checks together. Reuse it after edits with `replayChecks:true`.
For precise actions, probe taps with `chromatic_emulator_input_test` in the busiest scene.

When the game has a test plan, record the runs that prove its checks (`"recording": {}` on
`chromatic_emulator_run`), bind each check to its recording and run `chromatic_playtest {}` after each rebuild
([the test plan, replayed](../../rom-debugging/references/recorded-playtesting.md#the-test-plan-replayed)); without
a plan it answers `NOT_RUN`. Omit expect for visual matches. Use `"expect":{"variables":{"lit":1}}`
for gameplay state at the recorded action. For sound, bind an action ending just after the cue with
`"expect":{"audio":{"frames":12,"channel":"noise"}}`. This tests the mixed signal while noise is active.
Use separate checks for separate cues. Leave sound quality to a listener.
Check outstanding work with `chromatic_playtest {"action":"status"}` and replay the final build with
`chromatic_rom_build {"replayChecks":true}`. A successful build and passing checks are separate results.

## Screen fit

Inspect the longest labels, largest score and sprites together on a real frame.
`chromatic_emulator_observe {"layout":[{"x":88,"y":88,"text":"LEAD BALLOON"},{"x":140,"y":84,"width":16,"height":16}]}`
checks declared pixel boxes without advancing. Here label 0 extends 24 px past the right edge and overlaps
sprite 1. Use top-left screen coordinates. Text assumes 8 px per character. Give width instead for custom
fonts. Height defaults to 8. Inspect the image for actual placement, legibility and intentional layering.

Playtest status and replay can include `sessionDiagnostics` for the same ROM. These count all probes in
this chat, including retests. Review misses, inconclusive trials, overlaps and low banks before delivery.
They do not certify the screen or replace the plan.

## What to play

- From power-on: the title appears, the controls start the game, the D-pad moves, releasing stops as designed.
- The mechanic's yes and no: a press in range and one out of range, a jump that lands and one that hits a ceiling.
- Walls and edges at corners and at full speed; nothing stuck in a wall.
- A loss and a retry: everything a run owns starts fresh (read the variables: position, lives, timers, enemies).
- Representative transitions and reachable goals. Check the ending where practical. Prove a full run on request.
- Pause, sound and saves, when the game has them ([saves](banks-and-saves.md#saves)).

After fixing a fault, rebuild and play the same inputs again on the new ROM.

## Faults by their symptom

| Symptom | Look at |
| --- | --- |
| The build fails | `diagnostics` in order, each saying what to do; fix the first error ([building](building.md#reading-the-result)) |
| The build succeeds with warnings | its `COMPILER_WARNING`s, by file and line: a constant that overflows its type, a comparison always true, a missing prototype are bugs; past 16 (`diagnosticsTruncated`), and those from GBDK's own headers, in the log at `logPath` |
| A blank or white screen | `DISPLAY_ON` and `SHOW_BKG` after loading; palettes loaded with `set_bkg_palette` and `set_sprite_palette`; tiles loaded where the map's numbers point |
| Garbled background | tile numbers against what was loaded where; background tiles 128–255 overwritten by sprite tiles; the attribute map's VRAM bank bit; `VBK_REG` left at 1 |
| A sprite missing or wrong | `SHOW_SPRITES`, 8 × 8 or 8 × 16 mode, its tile, its palette bits, the (8, 16) offset added once; `chromatic_emulator_inspect` `"view": "oam"`; more than ten on its line |
| Buttons repeat, stick or miss | a press read from held instead of edges; a press carried across a screen change (`input_clear`); input read twice a frame |
| Only later levels or a bigger ROM fail | `game.map`: which bank holds the data; a pointer used while its bank is not mapped; `SWITCH_ROM` from banked code |
| A retry starts wrong | a variable the new run does not reset: read it with `symbol` at the start of the second run |
| It slows down or flickers | too much work a frame: whole-map writes while playing, loops over every tile, many sprites on one line |
| Garbage after a while | an array written past its end (a sprite or effect list), a counter that wraps its type |
| The save is lost or wrong | `saveKiB` is 0; `ENABLE_RAM` before reading; the save's version, size or check sum; what `save_load` answered, read by name |

## `chromatic_emulator_input_test`

- **Example:** `chromatic_emulator_input_test {"button":"a","variable":"jumping","expected":1,"offsets":32}`

For a neutral profile alone use `chromatic_emulator_input_test {"profileFrames":120}` (1–600).
Missed taps automatically profile the offset window. Look for gaps in joypad and vsync calls
and rendering peaks on those frames. These are GBDK calls, not CPU time. Direct register reads
or custom rendering may bypass them. Compare the same scene after an edit.

Step one neutral frame in a busy scene. Use your own fixed WRAM global. Each offset starts from the same snapshot after that many idle frames.
The copy holds the button for one frame and checks up to six frames from the press. Set `hold` or `within`
to change those lengths. Compare misses against a two-frame hold. The live game and recording stay put.

An expected value already seen without input makes that offset inconclusive. Omit expected to detect any
difference from neutral, e.g. for `x:i16`. Choose the effect you care about. A changed button flag alone
cannot prove a jump happened. This diagnostic does not bind a recording.

## `chromatic_emulator_trials`

- **Example:** `chromatic_emulator_trials {"inputs":"-:120","guard":"hp","saveAs":"idle"}`

Each case starts on a private copy of the paused ROM. No live advance, recording edits or save writes.
After spawning or restoring a checkpoint, try idle frames. A guard reports even a temporary decrease.
Use your own global names. Default u8, or suffix with `:i8`, `:u16`, `:i16` for fixed WRAM.

- Chain moves from the paused frame with `{"inputs":["right:12","right:$run right+a:16 right:8"],"vary":{"run":"0..30:5"},"until":{"variable":"stage","equals":2},"explore":{"progress":"x:i16","ready":"grounded","avoid":{"variable":"deaths","changes":true}},"read":["y:i16"]}`.
  Choose your moves and goal. `explore:{}` searches breadth first. Optional progress prefers larger values (lower:true reverses).
  Ready extends the last hold up to 48 frames for a nonzero value. Avoid rejects even brief hazards. Readouts help distinguish positions.
  Up to 32 moves, depth 16 by default (max 32), 512 candidates or 32,000 simulated frames. No setup or writes.
  Only found reached the goal. Partial gives a promising prefix. No path or divergence proves nothing about solvability.
  Pass the latest found `exploration.trialPath` as `trialPath` to chromatic_emulator_step to play it live.
  Moving, restoring or rebooting expires it. You can always edit and play `exploration.inputs` yourself.
  Record and bind real checks as you go.
- Navigate with `{"inputs":["up:8","down:8","left:8","right:8","a:2 -:3"],"explore":{"targets":[{"x:i16":[40,44],"y":56},{"room":2},{"boss_hp":0}],"avoid":{"variable":"hp","below":1},"savePath":"gate"}}`.
  Visit up to eight targets in order, one per input frame. Match every field together (exact or inclusive range).
  The search favors more targets then shorter distance to the next. Use your own globals, e.g. `{"switches":3,"door_open":1}`.
  With until, its condition must become true on or after the last target. Without ready, moves can turn immediately at each target.
  `targetFrames` counts from the paused frame. Only found saves inputs as `savedPath`. Retry on a copy from the same position
  with `{"route":"gate","expect":{"boss_hp":0}}`. To save the move choices instead, use top-level saveAs.
- Try a safe hit with `{"inputs":["left:6","right:6","a:3","-:4"],"explore":{"hit":"boss_hp","protect":"hp","track":[["px:i16","boss_x:i16"],["py:i16","boss_y:i16"]]}}`.
  Hit replaces until and looks for a drop below the initial value. Protect rejects any drop below its own starting value,
  even during a projectile hit. Track favors smaller coordinate gaps after targets and progress. Use matching units.
  Mix in dodges or ranged attacks, omit protect to trade health, or target zero HP for a complete fight.
- Try 15 jumps with `{"inputs":"right:$run right+a:$hold right:32","vary":{"run":"5..9","hold":[1,4,8]},"saveAs":"jump","read":["x:i16","y:i16"],"until":{"variable":"landed","equals":1},"compare":"x:i16"}`.
  A zero duration skips that action. Alternatively give an array of input strings. Up to 32 cases and 12,000 total frames.
  Stops require a newly true condition. Compare changes are [axis, earlier row, later row, delta] in ascending setting order.
- For a temporary start use `{"start":{"stage":3,"x:i16":"$pos"},"vary":{"pos":[40,48,56]},"inputs":"a:4 -:40","read":["hp"]}`.
  Use globals the game actually consumes. Prefer a setup route when initialization matters.
- Check ordinary release entry on the latest build with `{"boot":"fresh","setup":"start:2 -:20","release":{"stage":1},"inputs":"-:120","guard":"hp"}`.
  Cold starts run 120 frames by default. Adjust bootFrames for your title. Setup runs before checking release or applying start.
  After saving in live play use `{"boot":"retained","setup":"a:2 -:20","inputs":"-:60","expect":{"stage":3}}`.
  Repeat with corrupt and the expected fallback. Corruption inverts every save byte, or only the zero-based corruptByte.
- Reuse `{"route":"idle","guard":"hp","hud":[{"x":120,"y":0,"text":"{score:u16}"}]}`.
  Route uses just setup and inputs. To carry read and vary too, try `{"reuse":"jump","vary":{"run":"4..12:2","hold":[3]}}`.
  This tests 4,6,8,10,12. Supplied fields replace saved ones. Resupply boot, temporary values and checks. Names last this project session.
  HUD checks use widest observed decimal values and 8px glyphs. Use width for custom fonts.

Read zero-based cases by columns. Constants apply to every row. Failed lists give missed checks. Full detail adds event frames, ranges and sprite samples.
Ordinary steps monitor end-of-frame OAM and probe joypad and vsync calls on a copy. Investigate warnings in context.
These measurements cannot establish legibility, sound quality, fun or whether a delay was intentional.
Play the real route and keep the recording for delivery. A temporary start never verifies the release.

## Search and play

[Quick examples](quick-play.md). Use `find` alone on chromatic_emulator_step with optional image settings or detail.
Inside find use trials inputs or reuse, optional vary, read, saveAs, until and a required explore object.
Only confirmed inputs advance the live recording. A miss returns exploration and advancedFrames zero.
Optional find.expect checks final globals on the live route. A failed live check leaves the game advanced.
Inspect route.status. Use chromatic_emulator_trials when you want to decide before playing.

With either tool, saveAs remembers the moves. To carry over steering too, use tactics instead of reuse
and supply a new explore goal. This inherits vary, read, track, protect, avoid, progress, lower, ready and depth.
Override fields as needed. Targets, hit, until, temporary state, assertions and savePath never carry over.
