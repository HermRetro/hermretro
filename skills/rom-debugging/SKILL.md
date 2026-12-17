---
name: rom-debugging
description: "Playtest and debug ROM controls, visuals and mechanics."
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
  Fix defects and visual flaws. Skip duration targets unless requested.
- **Extensive** on request. Add every level, edge cases, combinations and broader regression checks.
  The player judges challenge and enjoyment.

At every depth honor open checks. Prove completion only on request or for an open F1. Tune difficulty
only on request. Use short recordings for planned checks. See [direct play and engine diagnostics](references/play.md).

## Play the ROM

Start with `chromatic_emulator_run` and `chromatic_emulator_step`. Batch known inputs in one
sequence. Use `sample:true` at meaningful points and inspect the final frame. For purely nonvisual
checks use `includeImages:false` and verify state with C symbols via `chromatic_emulator_inspect`
or GB Studio `debug`, `until` and `watch`. Inspect actual frames for visuals, unexpected results
and delivery. Use `chromatic_emulator_observe` to recover a missing image without repeating input.
See [stepped playtesting](references/stepped-playtesting.md) for longer routes and contact sheets.

## Finishable

Only for requested completion proof or an open F1. Add F1 to the test plan if requested, creating
a minimal plan if needed. Agree on a traversal for endless games. Follow [finish proof](references/finish.md)
for a continuous recorded run, binding and replay. Never claim a win from separate checks.

## In hermretro

C and installed games play their own cartridge. For authored GB Studio games verify direct versus web ROM
using [player selection](references/player.md). Never infer audio quality, physical play or user observations
from emulator frames. A missing browser does not block a headless check.
