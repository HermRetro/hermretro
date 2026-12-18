---
name: pixel-art
description: "Create sprites, backgrounds, animations and covers."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, pixel-art, palettes]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:rom-debugging]
---

# Make art for the selected game

Check the game's kind, dimensions, palette and current stage. Keep approved art and source files.
Use `skill_view("hermretro:pixel-art", file_path="references/native-pixel-tools.md")` for a specific page.
For another skill, use its own name and relative path.

## Choose a workflow

- **Exact pixels, gameplay rooms, repeatable tiles or manual art**. Use [native tools](references/native-pixel-tools.md).
  Use [tilemaps](../game-development/references/tilemaps.md) for GB Studio rooms.
- **New static sprite**. Match the project size and style. For an unconstrained design start at 32 × 32.
  Use the [recoverable grid](references/prompting-recoverable-grids.md) only after [checking capabilities](references/workflow.md#check-for-image-generation).
- **Animation**. Keep the approved still. Author frames natively with [animation guidance](references/prompting-grid-animation.md).
- **Colour title, ending, still or cover**. Use [paint and reduce](references/painted-art.md) if generation is
  available, otherwise native pixels. Compose original cover art for new games when artwork is in scope.
- **Existing file**. Preserve layers and exact pixels where required. See [interchange](references/authoring-and-interchange.md).

## Check for image generation

Check [image tool capabilities](references/workflow.md#check-for-image-generation) before spending on a grid.
Use native pixels if generation is off or unsuitable. Never pay for a probe.

## In hermretro

Keep originals in `art/`. Follow [engine import and cover rules](references/workflow.md#in-hermretro).
Check [hardware limits](references/hardware-and-imports.md) and [readability in motion](references/workflow.md#review).
Show existing artwork on its own line as `MEDIA:<absolute path>`. Use the real asset, preserving animation and palette.
