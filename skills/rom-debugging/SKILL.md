---
name: rom-debugging
description: "Playtest and debug ROM controls, visuals and mechanics."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, rom, emulator, debugging]
    related_skills: [hermretro:deployment, hermretro:setup]
---

# Playtest the ROM

## Build and choose the right evidence

Build with `chromatic_rom_build {}`. Review warnings, fix the first error and rebuild.
For missing tools see [setup](../setup/SKILL.md). Playtest successful builds.

Boot the exact returned ROM with `chromatic_emulator_run`. Verify the intended opening after a fresh restart. Batch inputs in `chromatic_emulator_step`.
For repeated tests save the route array (e.g. `[{"inputs":"start:2 -:8"}]`) in `scratch/run.json`.
Boot the rebuilt ROM at the same start,
then step with `{"routePath":"scratch/run.json"}`. Use bounded `until` waits for timing changes and
`expect` for checkpoints. Add `routeSteps` to retry a prefix and branch from there. Check held buttons, fades and dialogue waits before diagnosing controls.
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

Verify the player uses the tested cartridge. Never infer audio quality, physical play or user observations
from emulator frames. A missing browser does not block a headless check.
