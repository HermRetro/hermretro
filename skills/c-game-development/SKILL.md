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

# Develop a GBDK game

HermRetro games use a complete C project with GBDK (`gbdk.json`). Keep the selected project and respect its current review stage.
For an approved new game use `chromatic_project_create {"name":"Lantern Moth","template":"c","select":true}`.

- Recover settings and source names with `chromatic_project_inspect {"summary":true}`. Check `truncated`.
- For edits read the relevant source and patch it directly. Skip GB Studio scene and actor tools.
- Write C and headers in `src/`, data under `assets/`, helpers in `scratch/`. Run Python helpers with `chromatic_project_script`. Use absolute paths from
  `projectRoot`. Leave generated files alone.
- Optional [components](references/components.md) are editable copies. Try `chromatic_component_add {"names":["input","body","sprites"]}` or `chromatic_component_search {}`. Write your own when useful and save reusable code locally with `chromatic_component_save`.
- Start with [the playable loop and reusable pieces](references/starting.md), [sample game](references/pieces.md)
  or [frame timing, input and collision](references/game-loop.md).
- For [art](references/art.md) use hermretro:pixel-art and `chromatic_graphics_to_c`.
  Follow the returned `use` instructions for `load_<name>` and `show_<name>`.
  Check [hardware limits](references/cartridge.md), [banking and saves](references/banks-and-saves.md)
  or [sound](references/sound.md) as needed.
- [Build](references/building.md) only with `chromatic_rom_build {}`. Omit `sourcePath`, which compiles a single file. Fix the first diagnostic using its
  code and suggestedAction. Play `build/game.gbc` and [inspect variables](references/playing-and-faults.md)
  with `chromatic_emulator_inspect` using symbol names.

Use hermretro:game-design for mechanics, hermretro:rom-debugging to test and hermretro:game-delivery
for handover. Read individual pages with
`skill_view("hermretro:c-game-development", file_path="references/game-loop.md")`.

For runtime artwork read [C graphics](../pixel-art/references/c-graphics.md) with hermretro:pixel-art.
