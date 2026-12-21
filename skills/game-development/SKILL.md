---
name: game-development
description: "Build and edit GB Studio games. Find HermRetro tools."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:game-planning, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment, hermretro:setup]
---

# Build a GB Studio game

Keep the creator's editable GB Studio project. Respect review stages.
If unsure, confirm the selection with `chromatic_session_status`. See hermretro:setup for missing tools.
See [asset import](references/tools/art.md).

Build one playable interaction early. Use native scenes and events where they fit.
Preserve mechanics, IDs, script branches, collisions and unknown fields.
Use a [local extension](references/extensions-and-build.md) for gaps. For precise timing, motion or
rendering beyond built-in scenes, implement a [custom C scene](references/custom-scene-types.md)
under `plugins/` in this project. Playtest that mechanic in the ROM. Engine ejection requires authorization.

- For an approved new game use `chromatic_project_create {"name":"Lantern","template":"starter","select":true}`
  or `chromatic_project_create_blank`. Inspect the project with `chromatic_project_inspect {}`.
  After compaction use `chromatic_project_inspect {"summary":true}` for IDs, diagnostics and open checks.
- For edits, use `chromatic_project_inventory` to find unknown IDs. Inspect just the resource you
  need. Pair `chromatic_script_inspect` with `chromatic_script_edit`.
- Read and edit `.gbsproj` and `.gbsres` only with the chromatic tools. Use the current
  `projectRevision` for `chromatic_scene_apply` and the owner's `resourceRevision` for `chromatic_script_edit`.
  [Inspect again on conflict](references/revisions.md).
  Never write under `build/`. Keep PNG sources in `art/` and import art and audio with `chromatic_asset_import`.
- See [authoring and common errors](references/authoring.md), the [tool map](references/tool-map.md),
  [scenes](references/tools/scenes.md), [events](references/event-cookbook.md) and [genre guides](references/authoring-index.md).
  For temporary spawns use `chromatic_emulator_run` with `testStart`.

## Browser previews

Verify the intended opening. Use `chromatic_present_game` at a permitted stage, preserving play, saves and recordings. Use the [actual player URL](references/studio.md#browser-previews) only when the player is missing.
A preview cannot prove a ROM works. Inspect user screenshots directly.

## In hermretro

Build with `chromatic_rom_build`. Use hermretro:game-design for mechanics, hermretro:pixel-art for assets,
hermretro:rom-debugging for tests and hermretro:game-delivery for handover.
