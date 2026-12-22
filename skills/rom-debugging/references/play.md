# Play the current ROM

For a repeatable start, save the steps alone (e.g. `[{"inputs":"start:2 -:8"}]`) in `scratch/run.json`.
After a rebuild, boot the new ROM from the same start and use
`chromatic_emulator_step {"routePath":"scratch/run.json"}`. Add `routeSteps:2` on a longer route
to play its first two steps and branch. Waits run again. Inspect the first miss before continuing.
A route file stores instructions only. Keep recordings for proof.

## Direct play and regression checks

Sample frames 11 and 12, add A, then release.

```text
chromatic_emulator_run {"romPath":"<absolute ROM outputPath returned by the build>","restart":true,"initialFrames":120}
chromatic_emulator_observe {}
chromatic_emulator_step {"inputs":[{"buttons":["right"],"frames":11,"sample":true},{"buttons":["right"],"frames":1,"sample":true},{"buttons":["right","a"],"frames":2},{"buttons":[],"frames":1}],"imageLayout":"contact-sheet","scale":1}
```

List all held buttons in each input. Release all with `[]` for at least one frame. Batch to the next
decision (64 inputs, 3,600 frames, 8 samples including the last). Hermes drops duplicate calls
within a turn. Use one labelled sheet for multiple samples. Use `includeImages:false` only for
known travel with state checks. Keep images for visual checks and uncertain outcomes. Let fades finish. Check
controls, missed actions, damage, retry, lost progress, goal clarity and a full hazard cycle.

[Reuse an approach](plan-replay.md#reuse-an-approach) or a checkpoint to target later states.
Verify fixes on the latest ROM. With a plan, [bind and replay](plan-replay.md) passing checks,
grouped by recording. Run `chromatic_playtest {}` after rebuilding. Preserve failures, inspect mismatches
and report every open result. Use `tested` for observations and `untested` for gaps. Never claim a full
run from separate checks. See [Finishable](finish.md) only for requested proof or an open F1.

Inspect the current build with the active engine's debugging tools. Check
[cartridge limits](hardware-and-cartridge.md) for header or memory problems.
