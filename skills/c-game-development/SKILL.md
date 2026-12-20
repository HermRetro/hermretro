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

Keep the current project and review stage. Open only the references you need with
`skill_view("hermretro:c-game-development", file_path="references/game-loop.md")`.

- Approved new game — `chromatic_project_create {"name":"Lantern Moth","template":"c","select":true}`.
  Resume with `chromatic_project_inspect {"summary":true}`. Check `truncated`.
- Edit `gbdk.json`, `src/` and `assets/` via absolute paths under `projectRoot`. Leave generated files alone.
  Python helpers use relative paths, e.g. `chromatic_project_script {"script":"scratch/art.py"}`.
- [Frame loop](references/game-loop.md) — `vsync()`, read `joypad()` once, update, draw changes.
  Press edges are `held & ~previous`. Use counters for timing.
- [Hardware](references/cartridge.md) — 160×144, 8×8 tiles, 40 sprites total, 10 per scanline.
  [Banks and saves](references/banks-and-saves.md) — split large data into 16 KiB banks with `#pragma bank 255`.
- [Art](references/art.md) — follow `chromatic_graphics_to_c` output for `load_<name>` and `show_<name>`.
  See hermretro:pixel-art [C graphics](../pixel-art/references/c-graphics.md) and [audio](references/sound.md).
- [Build](references/building.md) only with `chromatic_rom_build {}`. Omit `sourcePath`. Fix the first diagnostic using its code and suggestedAction.
- [Play](references/playing-and-faults.md) — `chromatic_emulator_run {"romPath":"build/game.gbc","restart":true}`,
  `chromatic_emulator_step {"buttons":["right"],"frames":20,"includeImages":false}` for steps without images.
  Inspect globals by name with `chromatic_emulator_inspect`.

Use hermretro:game-design for mechanics, hermretro:rom-debugging for testing and hermretro:game-delivery for handover.

## Optional editable components

Pick any or write your own. `chromatic_component_add {"names":["motion","score"]}` copies dependencies
and returns usage. Edit the copies freely. For built-ins and local matches try
`chromatic_component_search {"query":"enemy waves, shots and hitboxes"}`.

- Loop — input loop states countdown random
- Movement — motion body jump_window facing impact camera scroll
- Actors — pool spawn patrol pursuit projectile pickup overlap health checkpoint
- Display — sprites animation hud hud_value menu typewriter
- Feedback — score combo particles shake flash hitstop fade palette_cycle transition tween
- Data and audio — levels far save sound tune

[Inspect, manage or save locally](references/components.md) · [source index](references/starting.md) · [examples](references/pieces.md)
