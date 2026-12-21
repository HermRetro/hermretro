---
name: c-game-development
description: "Build and edit C games using GBDK and gbdk.json."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:game-planning, hermretro:deployment]
---

# GBDK quick reference

Read on demand via
`skill_view("hermretro:c-game-development", file_path="references/game-loop.md")`.

- Approved new game — `chromatic_project_create {"name":"Lantern Moth","template":"c","select":true}`.
  Resume with `chromatic_project_inspect {"summary":true}`. Check `truncated`.
- Edit `gbdk.json`, `src/` and `assets/` via absolute paths under `projectRoot`. Leave generated files alone.
  Helpers use relative paths, e.g. `chromatic_project_script {"script":"scratch/art.py"}`.
- [Frame loop](references/game-loop.md) — `vsync()`, read `joypad()` once, update, draw changes.
  Detect presses with `held & ~previous`.
- [Hardware](references/cartridge.md) — 160×144, 8×8 tiles, 40 sprites total, 10 per scanline.
  [Banks and saves](references/banks-and-saves.md) — split large data into 16 KiB banks with `#pragma bank 255`.
- [Art](references/art.md) — follow `chromatic_graphics_to_c` output for `load_<name>` and `show_<name>`.
  See hermretro:pixel-art [C graphics](../pixel-art/references/c-graphics.md) and [audio](references/sound.md).
- [Build](references/building.md) only with `chromatic_rom_build {}`. Omit `sourcePath`. Use code and suggestedAction.
  Early compile or bank budget via `chromatic_c_check`.
- [Play](references/playing-and-faults.md) — `chromatic_emulator_run {"romPath":"build/game.gbc","restart":true}`,
  optionally add `"tryInput":{"button":"right","variable":"x:i16"}` for a neutral comparison on a copy.
  Batch with `chromatic_emulator_step {"inputs":"right:20 -:3 a:2","includeImages":false}`.
  Globals via `chromatic_emulator_inspect`, taps via `chromatic_emulator_input_test`, sound via `expect.audio`.
  `chromatic_playtest {"action":"status"}` lists gaps. Rebuild with `replayChecks:true` for full replay.

See hermretro:rom-debugging for faults.

## Optional editable components

Adapt or skip. `chromatic_component_add {"names":["motion","score"]}` copies dependencies
and returns usage. Edit freely. Search with
`chromatic_component_search {"query":"enemy waves, shots and hitboxes"}`.

- Loop — input loop states countdown random
- Movement — motion body jump_window facing impact camera scroll
- Actors — pool spawn patrol pursuit projectile pickup overlap health checkpoint
- Display — sprites animation hud hud_value menu typewriter
- Feedback — score combo particles shake flash hitstop fade palette_cycle transition tween
- Data and audio — levels far save sound tune

[Inspect, manage or save locally](references/components.md) · [source index](references/starting.md) · [examples](references/pieces.md)
