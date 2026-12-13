---
name: rom-debugging
description: "Playtest ROMs, debug failures and verify game completion."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, rom, emulator, debugging]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:deployment, hermretro:setup]
---

# Test a game on the emulator

Choose the smallest useful check. Load references under their owning skill, e.g.
`skill_view("hermretro:rom-debugging", file_path="references/plan-replay.md")`.

## Build and choose the right evidence

- **Compilation**. Run `chromatic_rom_build {}` on the selected project. Fix the first error and rebuild.
  Review warnings separately. For a missing toolchain see [setup](../setup/SKILL.md). Playtest successful builds.
- **Quick check**. Observe the intended ROM before and after the key input.
  Skip routine recordings. Each boots fresh and takes space.
- **Bug**. Reproduce the smallest failing sequence. Keep the ROM hash, frame, input and observed result.
  Change one cause, rebuild and replay that sequence. Test a neighbouring case that should remain unchanged.
- **Plan or finish proof**. Start a fresh recorded attempt. See [finishable](#finishable) and
  [binding and replay](references/plan-replay.md) for full runs. For checkpoints, clips, divergence or
  recovery use [recordings](references/recorded-playtesting.md).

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

Open [playtest questions](references/quality.md) before testing new games, mechanic changes or fixes.
Test the likeliest genre shortcut. End a recorded step before inputs differ and
[replay the approach](references/plan-replay.md#reuse-an-approach) for alternatives. After fixes or
tuning, repeat each failing sequence exactly and play the intended route on the final ROM. Bind passing checks.
Log expected and actual results in the plan. For visuals, name both consecutive frames and what
stayed visible or disappeared.
Without a plan use `tested` and report gaps in `untested`. Check changed art for contrast and clipping in play.

- **GB Studio**. Use [source stepping](references/stepped-playtesting.md) with `until` for
  uncertain timing and `watch` for scene or counter changes.
  Match source artifacts to the running build. Use [diagnostics](references/emulation-and-regression.md)
  for graphics, memory and audio and [cartridge limits](references/hardware-and-cartridge.md) for headers.
- **C**. Play `build/game.gbc`. Use `chromatic_emulator_inspect {"view":"memory","symbol":"score","length":2}`
  for a readable global. See [C diagnostics](../c-game-development/references/playing-and-faults.md).
  Avoid source debugging, `until`, `watch` and step `debug`. A refused debug read can follow inputs already
  applied. Observe before retrying. Bind by frames without scene or variable expectations.

## Finishable

Prove the final game in one uninterrupted run from power-on on the current native build. Use
`chromatic_emulator_run` with `restart:true` and `recording:{}`. No restores, memory writes or shortcuts.
Reach the ending and wait out the fade. For endless play follow the agreed full traversal. Stop with
`chromatic_emulator_recording {"action":"stop","outcome":"passed"}` or record failure honestly.
Even without a plan, set `finishRun` to the stopped `recordingPath` or, once archived, the returned
`archivePath` (`chromatic_emulator_recording` action `retrieve`). Bind, replay and report on the current
native ROM. A changed hash needs fresh proof. Test a different web ROM separately before presenting.
Never submit its recording for the native build.

For `docs/game/TEST-PLAN.md`, save passing steps' `recordingSpan` session, branch and action index. Bind
each recording's checks together. F1 binds the whole stopped passing run without an action limit.
Run `chromatic_playtest {}` after every rebuild. Fix failures, keep the original checks and replay.
Include every open result, actual difficulty, time and retries. Supply `finishRun` for F1 passed or failed.
If you could not reach the ending, report F1 failed with the stopped failed recording and explain where.
If you skipped the run, use `not run` without a recording, as in [planning](../game-planning/SKILL.md#workflow).
A sampled match counts as passed. Identify gaps and reserve `needs review` for human checks.

## In hermretro

C and installed games play their own cartridge. For authored GB Studio games verify direct versus web ROM
using [player selection](references/player.md). Never infer audio quality, physical play or user observations
from emulator frames. A missing browser does not block a headless check.

During an open stage, submit only that review without a build report. For delivery, complete the game card.
If a repair lacks a cover and screenshots are allowed, pass a clear recorded gameplay PNG as `cover`
to `chromatic_game_info`. Then call `chromatic_present_game` and one `chromatic_build_report`.
If a replay error needs passing evidence or an unbound F1 needs a passing `finishRun`, report first
and then present the same ROM. Never report twice.
Use `unfinished` only for an authorized early view, the first-level review or a genuinely blocked report.
