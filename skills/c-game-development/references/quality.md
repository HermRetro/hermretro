# Investigate gameplay issues

Read `sessionDiagnostics` from `chromatic_playtest {"action":"status"}` or replay for this ROM.
`followUp` suggests what to inspect based on this chat's measurements, including deliberate
failures and retests. Pick what matters for the game. Check fixes on the new ROM with real inputs.

- **Flicker.** At the peak frame and screen line, `sprites.overLineSlots` lists zero-based OAM
  entries after the first ten. They can lose part of a sprite even when `excludedObjects` is zero.
  `atRisk` identifies up to four visible candidates by slot, tile, VRAM bank and screen x/y.
  `firstRisk` locates the first on-screen candidate even when the peak is later or offscreen.
  With images enabled, the first such step or replay can return `spriteFrame`. Open its file
  with `vision_analyze` to check that native frame. It is separate from requested samples.
  Build probes and saved routes flag overflow in their own results even before recording.
  Move unused `hiddenBlockers` out of vertical range. Keep important objects earlier in OAM if helpful.
  `overStart` locates the longest run of over-budget frames within one monitored step or replay.
  End-of-frame OAM estimates can miss raster effects. Check adjacent images at native size.
- **Controls.** In `copyPacing`, `longestStart` locates the longest gap in each routine.
  `firstUnpolled` identifies a complete press and release within one step with no joypad() during
  the hold. Check a real effect with `chromatic_emulator_input_test {"button":"a","variable":"jumping","hold":1}`
  and compare hold 2 from neutral. Custom input and intentional fades can bypass these probes.
- **HUD.** Inspect the declared boxes and actual frame with
  `chromatic_emulator_observe {"layout":[{"x":104,"y":0,"text":"HP 10/10"}]}`.
  Use width in pixels for proportional fonts. Check contrast against busy scenery.
- **Retry.** After a checkpoint or respawn, try
  `chromatic_emulator_trials {"inputs":["-:60","right:30 -:30"],"guard":"hp","read":["x:i16"]}`.
  A `firstDrop` on a copy is a lead. Check whether the player had time to act.
- **Progress.** `routeStops` counts live waits or assertions that stopped short. Inspect the last
  observed state. Try leaving and returning, or an alternative path from before the obstacle.
  Check reset and the ending through controls. Never infer a softlock from a missed wait alone.

For a polish pass, compare the first encounter with a later one. Watch the time between a warning
and damage, the response to a hit or pickup, and the trip back after a mistake. Try a detour or
spend a key early. Can the player still tell what to do and get there? Keep intentional difficulty.
Check noisy scenes at 160×144 for distinct silhouettes, readable hazards and clear exits.
In a contact sheet, compare the feet and pivot across poses before judging the animation in motion.
Preserve approved artwork while trying changes on separate copies.

Use your own globals. [Play and saved routes](playing-and-faults.md) covers recording, HUD probes,
save recovery and copy limits. Only real play supplies recording evidence.
