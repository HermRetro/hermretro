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

# Playtest the ROM

## Build and choose the right evidence

Build with `chromatic_rom_build {}`. Review warnings, fix the first error and rebuild.
For missing tools see [setup](../setup/SKILL.md). Playtest successful builds.

Start with `chromatic_emulator_run`. Batch inputs in `chromatic_emulator_step`.
Use a [route](references/stepped-playtesting.md) to sample key frames and stop on missed
GB Studio assertions. Check waiting buttons before diagnosing controls.
Use `includeImages:false` only for nonvisual checks. Inspect frames for visuals, failures and delivery.

`chromatic_rom_build {"replayChecks":true}` replays bound checks and can end headless play.

- **Quick** for small edits. Verify the change and one nearby regression risk. Reproduce bugs,
  fix and repeat inputs. Inspect changed art in play. Skip routine recordings.
- **Standard** for new games and mechanic changes. Follow [quality checks](references/quality.md).
  Test controls, visuals, mechanics, progression, failure and recovery. Skip duration
  targets unless requested.
- **Extensive** on request. Cover every level, edge cases, combinations and broader regressions.
  Players judge challenge and enjoyment.

Always honor open checks. Use short recordings for planned checks. Tune difficulty only on request.
See [direct play and diagnostics](references/play.md). Follow hermretro:game-delivery.

## Finishable

Prove completion only on request or for an open F1. On request add F1, creating a plan if needed.
Agree on a traversal for endless games. Follow [finish proof](references/finish.md) for a continuous
recorded run, binding and replay. Never claim a win from separate checks.

## In hermretro

C and installed games play their own cartridge. For authored GB Studio games verify direct versus web ROM
using [player selection](references/player.md). Never infer audio quality, physical play or user observations
from emulator frames. A missing browser does not block a headless check.
