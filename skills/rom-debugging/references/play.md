# Play the current ROM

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

- **GB Studio**. Use [source stepping](stepped-playtesting.md) with `until` for
  uncertain timing and `watch` for scene or counter changes.
  Match source artifacts to the running build. Use [diagnostics](emulation-and-regression.md)
  for graphics, memory and audio and [cartridge limits](hardware-and-cartridge.md) for headers.
- **C**. Play `build/game.gbc`. Use `chromatic_emulator_inspect {"view":"memory","symbol":"score","length":2}`
  for a readable global. See [C diagnostics](../../c-game-development/references/playing-and-faults.md).
  Avoid source debugging, `until`, `watch` and step `debug`. A refused debug read can follow inputs already
  applied. Observe before retrying. Bind by frames without scene or variable expectations.
