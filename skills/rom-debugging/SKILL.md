---
name: rom-debugging
description: "Test ROM visuals, controls and mechanics, debug bugs and verify requested completions."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, rom, emulator, debugging]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:deployment, hermretro:setup]
---

# Test a game on the emulator

Choose coverage by task. Load references under their owning skill, e.g.
`skill_view("hermretro:rom-debugging", file_path="references/plan-replay.md")`.

## Build and choose the right evidence

- **Compilation**. Run `chromatic_rom_build {}` on the selected project. Fix the first error and rebuild.
  Review warnings separately. For a missing toolchain see [setup](../setup/SKILL.md). Playtest successful builds.
- **Quick** for small edits. On the actual ROM check the change and one nearby regression risk.
  For bugs reproduce, fix and repeat the failing inputs. Inspect changed art in play. Skip routine recordings.
- **Standard** for new games and mechanic changes. Use [quality checks](references/quality.md). Test
  controls, inspect representative gameplay, check mechanics, progression, failure and recovery.
  Fix defects and visual flaws. A win, duration target or balance adjustment is unnecessary unless requested.
- **Extensive** on request. Add every level, edge cases, combinations and broader regression checks.
  Only tune difficulty or prove completion when asked. The player judges challenge and enjoyment.

Use short recordings for planned checks. For checkpoints, clips or divergence see
[recordings](references/recorded-playtesting.md). Existing plan obligations apply at every depth.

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

[Reuse an approach](references/plan-replay.md#reuse-an-approach) or a checkpoint to target later states.
Verify fixes on the latest ROM. With a plan, [bind and replay](references/plan-replay.md) passing checks,
grouped by recording. Run `chromatic_playtest {}` after rebuilding. Preserve failures, inspect mismatches
and report every open result. Use `tested` for observations and `untested` for gaps. Never claim a full
run from separate checks. See [Finishable](#finishable) only for requested proof or an open F1.

- **GB Studio**. Use [source stepping](references/stepped-playtesting.md) with `until` for
  uncertain timing and `watch` for scene or counter changes.
  Match source artifacts to the running build. Use [diagnostics](references/emulation-and-regression.md)
  for graphics, memory and audio and [cartridge limits](references/hardware-and-cartridge.md) for headers.
- **C**. Play `build/game.gbc`. Use `chromatic_emulator_inspect {"view":"memory","symbol":"score","length":2}`
  for a readable global. See [C diagnostics](../c-game-development/references/playing-and-faults.md).
  Avoid source debugging, `until`, `watch` and step `debug`. A refused debug read can follow inputs already
  applied. Observe before retrying. Bind by frames without scene or variable expectations.

## Finishable

When completion proof is requested, add F1 to the test plan (create one if needed). Respect an existing
open F1. Record one continuous run on the current native ROM with `chromatic_emulator_run`,
`restart:true` and `recording:{}`. No restores, memory changes or shortcuts. Reach the settled ending
or the agreed endless traversal. Stop with `chromatic_emulator_recording` and the true outcome.
Bind a passing F1 without an action limit and replay. A new ROM needs fresh proof.

For F1 passed or failed, supply the stopped recording's `recordingPath` as `finishRun` (or the
retrieved `archivePath`). Use `not run` with no recording if skipped. Report blockers honestly.
Never use a web recording as native evidence.

## In hermretro

C and installed games play their own cartridge. For authored GB Studio games verify direct versus web ROM
using [player selection](references/player.md). Never infer audio quality, physical play or user observations
from emulator frames. A missing browser does not block a headless check.

During an open stage, submit only that review without a build report. For delivery, complete the game card.
If a repair lacks a cover and screenshots are allowed, pass a clear recorded gameplay PNG as `cover`
to `chromatic_game_info`. Then call `chromatic_present_game` and one `chromatic_build_report`.
If a replay error needs passing evidence or an unbound F1 needs a passing `finishRun`, report first
and then present the same ROM. Never report twice. When a player can answer, use the report's
`questions` for focused feedback on challenge, controls, visibility or a possible bug.
Use `unfinished` only for an authorized early view, the first-level review or a genuinely blocked report.
