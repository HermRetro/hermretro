---
name: c-game-development
description: "Build and edit C games using GBDK and gbdk.json."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment]
---

# GBDK quick reference

- New game — `chromatic_project_create {"name":"Lantern Moth","template":"c","select":true}`.
  Resume with `chromatic_project_inspect {"summary":true}`. Check `truncated`.
- Try `quickCheck` on build. Repeat via `play-routes.json`.
- Edit `gbdk.json`, `src/`, `assets/` under absolute `projectRoot`.
  Run `chromatic_project_script {"script":"scratch/draw.py"}`.
- [Loop](references/game-loop.md) — `vsync()`, `joypad()`, update, draw changes. Presses `held & ~previous`.
- [Hardware](references/cartridge.md) — 160×144, 8×8 tiles, 40 sprites, 10/line.
  [Banks and saves](references/banks-and-saves.md) — 16 KiB banks, `#pragma bank 255`.
- [Art](references/art.md) — `chromatic_graphics_to_c` gives `load_<name>`, `show_<name>`. [C graphics](../pixel-art/references/c-graphics.md),
  [audio](references/sound.md).
- [Build](references/building.md) — `chromatic_rom_build {}`. Omit `sourcePath`. Check code and suggestedAction. Budget via `chromatic_c_check`.
- [Play first](references/quick-play.md) — record, batch and replay `build/game.gbc`.
  [Advanced](references/playing-and-faults.md) — `chromatic_emulator_trials`, `chromatic_emulator_input_test`.
  `chromatic_emulator_step {"inputs":"right:20 -:3 a:2","includeImages":false}`.
  Use hermretro:rom-debugging as needed. Script limits are 20s CPU and 30s wall.

## Optional editable components

[Quality](references/quality.md)
[Generate art](references/pixel-art.md) · [Marker](templates/prototype/main.c)
`chromatic_component_add {"names":["kit:tilemaps","kit:composer"]}`
`chromatic_component_search {"plan":true}`

- Art — pixel_art kit:tilemaps kit:art_preview kit:asset_batch kit:lettering kit:illustration kit:sprite_sheet
- Loop — input loop states countdown random
- Movement — motion body jump_window facing impact camera scroll
- Actors — pool spawn patrol pursuit projectile pickup overlap health checkpoint
- Display — sprites animation hud hud_value menu typewriter
- Feedback — score combo particles shake flash hitstop fade palette_cycle transition tween
- Data and audio — levels far save sound tune kit:composer kit:world kit:search_batches

[Manage](references/components.md) · [source index](references/starting.md) · [examples](references/pieces.md)
