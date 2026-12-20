---
name: from-scratch
description: "Write a standalone game in C with GBDK from scratch."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging]
---

# From Scratch

Keep the selected project and current review stage. After approval create a new game with
`chromatic_project_create {"name":"Lantern Moth","template":"c","select":true}`.
Inspect the selected project with `chromatic_project_inspect {"summary":true}`.
Read its `gbdk.json` and `src/main.c`. Write the game's own implementation in C under `src/`.
Use absolute paths from the project root for file tools. Keep source artwork under `art/`, included data and
PNGs under `assets/`, and helper scripts under `scratch/`. Leave generated files alone.

Design the control loop and game state for this game. Synchronize screen updates with the display, distinguish
held buttons from new presses and reset transient state on retry. Check tile, palette, sprite and memory budgets
as the game grows. Use hermretro:pixel-art for artwork. Run `chromatic_graphics_analyze` and
`chromatic_graphics_to_c` and follow the result's load and display instructions.

Optional `chromatic_c_check {"files":["src/player.c"]}` compiles isolated files. Omit files to link and budget banks without replacing the ROM.
Build the project with `chromatic_rom_build {}`. Address the first diagnostic before rebuilding.
Play `build/game.gbc` from power-on with `chromatic_emulator_run`, then use `chromatic_emulator_step` for inputs.
From neutral, `chromatic_emulator_input_test {"button":"a","variable":"jumping","expected":1}` tests tap timing on a copy.
Inspect a global in work RAM by name, for example
`chromatic_emulator_inspect {"view":"memory","symbol":"score","length":2}`.
Use [variable checks](../rom-debugging/references/c-checks.md) for gameplay and frames for visuals. Verify a full run including failure and restart.

For runtime artwork read [C graphics](../pixel-art/references/c-graphics.md) with hermretro:pixel-art.
